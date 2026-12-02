// Browser side of passkeys (A-18), talking to /device/passkey/*. Where the browser and passkey can do
// it (the PRF extension), a passkey also brings your groups' keys along (#110): it produces a secret
// that never leaves the device, which seals your vault key.
import { resolve } from '$app/paths';
import {
	browserSupportsWebAuthn,
	startAuthentication,
	startRegistration
} from '@simplewebauthn/browser';
import { openVaultWithSecret, sealVaultWithSecret, syncKeys } from '#lib/crypto/vault.ts';

export const passkeysSupported = () => browserSupportsWebAuthn();

async function post<T>(path: string, body?: unknown): Promise<T> {
	const response = await fetch(path, {
		method: 'POST',
		headers: body ? { 'content-type': 'application/json' } : {},
		body: body ? JSON.stringify(body) : undefined
	});
	if (!response.ok) throw new Error(`${path}: ${response.status}`);
	return response.json();
}

const PRF = { prf: { eval: { first: new TextEncoder().encode('keeping-tabs-vault') } } };

type WithPrf = { prf?: { enabled?: boolean; results?: { first?: BufferSource } } };

const prfSecret = (results: unknown) => {
	const first = (results as WithPrf).prf?.results?.first;
	if (!first) return null;
	return new Uint8Array(first instanceof ArrayBuffer ? first : (first as ArrayBufferView).buffer);
};

/** What's sent to the server: never the secret the passkey produced */
const withoutSecret = <T extends object>(response: T) => ({
	...response,
	clientExtensionResults: {}
});

/** Saves a passkey for the current person; throws if cancelled or rejected. */
export async function savePasskey() {
	const optionsJSON = await post<Parameters<typeof startRegistration>[0]['optionsJSON']>(
		resolve('/device/passkey/register/options')
	);
	const response = await startRegistration({
		optionsJSON: { ...optionsJSON, extensions: PRF as never }
	});
	await post(resolve('/device/passkey/register'), withoutSecret(response));
	await sealVaultForPasskey(response.id, optionsJSON.rp.id, response.clientExtensionResults).catch(
		() => {}
	);
}

/** A passkey used only for its secret, the one given or whichever the person picks */
async function secretFrom(rpId: string | undefined, id?: string) {
	const used = await startAuthentication({
		optionsJSON: {
			challenge: btoa(crypto.randomUUID()).replace(/=+$/, ''),
			rpId,
			allowCredentials: id ? [{ id, type: 'public-key' }] : [],
			userVerification: 'preferred',
			extensions: PRF as never
		}
	});
	return { id: used.id, secret: prfSecret(used.clientExtensionResults) };
}

/** The passkey carries this device's vault from now on; the server keeps it getting every key */
const storeSealedVault = async (id: string, secret: Uint8Array) =>
	post(resolve('/device/passkey/vault'), { id, ...(await sealVaultWithSecret(secret)) });

/**
 * Many passkeys only produce their secret when used, not when made: then it's used once now. Only
 * one that says it can't is left out; Safari doesn't always say it can.
 */
async function sealVaultForPasskey(id: string, rpId: string | undefined, made: unknown) {
	if ((made as WithPrf).prf?.enabled === false && !prfSecret(made)) return;
	const secret = prfSecret(made) ?? (await secretFrom(rpId, id)).secret;
	if (secret) await storeSealedVault(id, secret);
}

/**
 * Lets a passkey saved before it could bring the vault along do so now (#298), from a device that
 * has the vault. False when the passkey can't.
 */
export async function sealVaultWithPasskey() {
	const { id, secret } = await secretFrom(location.hostname);
	if (!secret) return false;
	await storeSealedVault(id, secret);
	return true;
}

/**
 * What a passkey sign-in did with the groups' keys: opened the vault it carries, started carrying
 * this device's, or couldn't, since the passkey gave no secret
 */
export type PasskeyKeys = 'opened' | 'carried' | 'no-secret' | 'not-opened';

/** Signs in with a passkey, making this device that person; throws if cancelled or unknown. */
export async function continueWithPasskey(): Promise<PasskeyKeys> {
	const optionsJSON = await post<Parameters<typeof startAuthentication>[0]['optionsJSON']>(
		resolve('/device/passkey/login/options')
	);
	const response = await startAuthentication({
		optionsJSON: { ...optionsJSON, extensions: PRF as never }
	});
	const { sealedVault } = await post<{ sealedVault: string | null }>(
		resolve('/device/passkey/login'),
		withoutSecret(response)
	);
	// Some passkeys only give their secret when asked for by name, not when picked from a list
	const secret =
		prfSecret(response.clientExtensionResults) ??
		(await secretFrom(optionsJSON.rpId, response.id).catch(() => ({ secret: null }))).secret;
	if (!secret) return 'no-secret';
	let result: PasskeyKeys = 'carried';
	if (sealedVault) {
		const opened = await openVaultWithSecret(secret, sealedVault).catch(() => false);
		result = opened ? 'opened' : 'not-opened';
		// The same vault again, now saying which it is (older passkeys didn't): kept complete
		if (opened) await storeSealedVault(response.id, secret).catch(() => {});
	}
	// A passkey that has never carried the vault: from now on it carries this device's (#298)
	else await storeSealedVault(response.id, secret).catch(() => {});
	await syncKeys().catch(() => {});
	return result;
}
