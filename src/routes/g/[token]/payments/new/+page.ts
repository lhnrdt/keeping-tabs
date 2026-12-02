import { openedGroupLoad } from '#lib/crypto/open-data.ts';
import type { PageLoad } from './$types';

// The server sends nothing of its own here (null): nothing to add then
export const load: PageLoad = async ({ data, parent }) =>
	(await openedGroupLoad(data, parent)) ?? undefined;
