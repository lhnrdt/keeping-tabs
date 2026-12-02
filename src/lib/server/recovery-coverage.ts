// Whether each way back brings all of a person's groups back (#394): a passkey or the recovery key
// opens one vault, and that vault needs a copy of the key of every encrypted group they're in.
import { and, eq, isNotNull, isNull } from 'drizzle-orm';
import type { Db } from './db';
import { groups, members, passkeys, people, personKeys } from './db/schema';

/** All of them, some missing, or not known (saved before it said which vault it opens) */
export type Coverage = 'all' | 'missing' | 'unknown';

const coverageOf = (
	vaultId: string | null,
	needed: readonly string[],
	byVault: Map<string, Set<string>>
): Coverage => {
	if (!vaultId) return 'unknown';
	const held = byVault.get(vaultId) ?? new Set();
	return needed.every((keyId) => held.has(keyId)) ? 'all' : 'missing';
};

export async function recoveryCoverage(db: Db, personId: string) {
	const [needed, stored, keys, [person]] = await db.batch([
		db
			.select({ keyId: groups.keyId })
			.from(members)
			.innerJoin(groups, eq(groups.id, members.groupId))
			.where(
				and(eq(members.personId, personId), isNull(groups.deletedAt), isNotNull(groups.keyId))
			),
		db
			.select({ vaultId: personKeys.vaultId, keyId: personKeys.keyId })
			.from(personKeys)
			.where(eq(personKeys.personId, personId)),
		db
			.select({ sealedVault: passkeys.sealedVault, vaultId: passkeys.vaultId })
			.from(passkeys)
			.where(eq(passkeys.personId, personId)),
		db
			.select({ vault: people.recoveryVault, vaultId: people.recoveryVaultId })
			.from(people)
			.where(eq(people.id, personId))
	]);
	const keyIds = needed.map((row) => row.keyId!);
	const byVault = new Map<string, Set<string>>();
	for (const { vaultId, keyId } of stored) {
		byVault.set(vaultId, (byVault.get(vaultId) ?? new Set()).add(keyId));
	}
	return {
		/** One per passkey; one that carries no vault at all brings none back */
		passkeys: keys.map((key): Coverage =>
			key.sealedVault ? coverageOf(key.vaultId, keyIds, byVault) : 'missing'
		),
		/** The recovery key's; null without one that opens a vault */
		recovery: person?.vault ? coverageOf(person.vaultId, keyIds, byVault) : null
	};
}
