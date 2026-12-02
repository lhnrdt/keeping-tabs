import { error, redirect } from '@sveltejs/kit';
import { resolve } from '$app/paths';
import { isKey, isSealed } from '#lib/crypto/seal.ts';
import { recoveryCoverage } from '#lib/server/recovery-coverage.ts';
import {
	ensurePerson,
	findPerson,
	hasRecoveryKey,
	recoveryKeyIsOutdated,
	saveRecoveryKey
} from '#lib/server/people.ts';
import { vaultIdOrNull } from '#lib/server/person-keys.ts';
import type { Actions, PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ locals }) => {
	const person = await findPerson(locals.db, locals.deviceKey);
	// Nothing to back up yet; this device might be someone returning, though
	if (!person) redirect(303, resolve('/you/devices'));
	const [recoveryKey, outdated, coverage] = await Promise.all([
		hasRecoveryKey(locals.db, person.id),
		recoveryKeyIsOutdated(locals.db, person.id),
		recoveryCoverage(locals.db, person.id)
	]);
	return {
		passkeyCount: coverage.passkeys.length,
		/** Passkeys that don't bring all groups back, or may not: one confirmation fixes them */
		passkeysToFix: coverage.passkeys.filter((each) => each !== 'all').length,
		hasRecoveryKey: recoveryKey,
		// An older key, or one whose vault lacks a group's key: a new one brings all back
		recoveryKeyOutdated: outdated || coverage.recovery === 'missing'
	};
};

export const actions: Actions = {
	/** A new recovery key, made and shown once in the browser (A-16) */
	createRecoveryKey: async ({ locals, request }) => {
		const form = await request.formData();
		const proof = form.get('recoveryProof');
		const vault = form.get('recoveryVault');
		const vaultId = form.get('recoveryVaultId');
		if (!isKey(proof) || !isSealed(vault)) error(400);
		const person = await ensurePerson(locals.db, locals.deviceKey);
		await saveRecoveryKey(locals.db, person.id, proof, vault, vaultIdOrNull(vaultId));
		return { recoveryCreated: true };
	}
};
