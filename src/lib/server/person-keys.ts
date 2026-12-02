// What's kept for a person's other devices (#110): only sealed copies of keys.
import { and, count, desc, eq, gt, inArray, isNotNull, or, sql } from 'drizzle-orm';
import { keyIdIn } from '#lib/crypto/seal.ts';
import type { Db } from './db';
import { passkeys, people, personKeys, personVaults } from './db/schema';

/** Vaults no device has said it holds for this long are left out: probably cleared away */
const VAULT_GONE_MS = 90 * 24 * 60 * 60 * 1000;
/** ...and only the latest few, so a device doesn't put each key in ever more vaults */
const MAX_VAULTS = 10;

const KEY_ID = /^[\w-]{8}$/;

/** A vault id as sent, or null when it isn't one */
export const vaultIdOrNull = (value: unknown) =>
	typeof value === 'string' && KEY_ID.test(value) ? value : null;

/**
 * The vaults a passkey or the recovery key opens: always listed, however long no device has said it
 * holds them, so every device keeps putting every key in them and they always bring all back
 */
async function vaultsThatRecover(db: Db, personId: string) {
	const [fromPasskeys, [person]] = await db.batch([
		db
			.select({ vaultId: passkeys.vaultId })
			.from(passkeys)
			.where(and(eq(passkeys.personId, personId), isNotNull(passkeys.vaultId))),
		db.select({ vaultId: people.recoveryVaultId }).from(people).where(eq(people.id, personId))
	]);
	return [...fromPasskeys.map((row) => row.vaultId), person?.vaultId].filter((id): id is string =>
		Boolean(id)
	);
}

export async function keysOf(db: Db, personId: string, now = new Date()) {
	const recovering = await vaultsThatRecover(db, personId);
	const recent = gt(personVaults.seenAt, new Date(now.getTime() - VAULT_GONE_MS));
	const [keys, [person], vaults] = await db.batch([
		db
			.select({ keyId: personKeys.keyId, sealed: personKeys.sealed })
			.from(personKeys)
			.where(eq(personKeys.personId, personId)),
		db.select({ recoveryVault: people.recoveryVault }).from(people).where(eq(people.id, personId)),
		db
			.select({
				vaultId: personVaults.vaultId,
				publicKey: personVaults.publicKey,
				seenAt: personVaults.seenAt
			})
			.from(personVaults)
			.where(
				and(
					eq(personVaults.personId, personId),
					recovering.length ? or(recent, inArray(personVaults.vaultId, recovering)) : recent
				)
			)
			.orderBy(desc(personVaults.seenAt))
	]);
	// The ones that recover first, then the latest few others
	const kept = [
		...vaults.filter((vault) => recovering.includes(vault.vaultId)),
		...vaults.filter((vault) => !recovering.includes(vault.vaultId)).slice(0, MAX_VAULTS)
	];
	return {
		keys,
		recoveryVault: person?.recoveryVault ?? null,
		vaults: kept.map(({ seenAt, ...vault }) => ({ ...vault, seenAt: seenAt.getTime() }))
	};
}

/** A device holding this vault says so, with its public key */
export const storeVault = (
	db: Db,
	personId: string,
	{ vaultId, publicKey }: { vaultId: string; publicKey: string },
	now = new Date()
) =>
	db
		.insert(personVaults)
		.values({ personId, vaultId, publicKey, seenAt: now })
		.onConflictDoUpdate({
			target: [personVaults.personId, personVaults.vaultId],
			set: { publicKey, seenAt: now }
		});

/** Sealed copies one person can keep, one per group and vault: far more than anyone needs */
const MAX_STORED = 10_000;

export async function storeKeys(
	db: Db,
	personId: string,
	keys: readonly { keyId: string; sealed: string }[]
) {
	const [{ stored }] = await db
		.select({ stored: count() })
		.from(personKeys)
		.where(eq(personKeys.personId, personId));
	if (stored + keys.length > MAX_STORED) return;
	for (const { keyId, sealed } of keys) {
		await db
			.insert(personKeys)
			.values({ personId, keyId, vaultId: keyIdIn(sealed), sealed })
			.onConflictDoUpdate({
				target: [personKeys.personId, personKeys.keyId, personKeys.vaultId],
				set: { sealed: sql`excluded.sealed` }
			});
	}
}

export const storeRecoveryVault = (db: Db, personId: string, recoveryVault: string) =>
	db.update(people).set({ recoveryVault }).where(eq(people.id, personId));
