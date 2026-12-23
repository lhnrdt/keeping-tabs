// A group link's key in the address (#110). Apart from the keyring, which the service worker uses too
// and which has no address to look at. app.html also keeps it for the tab as soon as the page
// arrives: a form sent before the app started (joining, the note) reloads the page without it.
import { rememberKey } from './keyring';
import { isKey } from './seal';

const HASH_KEY = /(?:^#|&)key=([\w-]{43})(?:&|$)/;
/** Where app.html keeps it, in sessionStorage */
const KEPT = 'kt-link-key';

function keptForTab() {
	try {
		const key = sessionStorage.getItem(KEPT);
		sessionStorage.removeItem(KEPT);
		return key ?? undefined;
	} catch {
		return undefined;
	}
}

/** A group link's key, if the address has one or this tab kept it: kept, and out of the address */
export async function takeKeyFromAddress() {
	const inAddress = HASH_KEY.exec(location.hash)?.[1];
	const key = inAddress ?? keptForTab();
	if (!isKey(key)) return undefined;
	keptForTab();
	const id = await rememberKey(key);
	if (inAddress) history.replaceState(history.state, '', `${location.pathname}${location.search}`);
	return { key, id };
}
