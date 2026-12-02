// Something a section of the app shows at the top of each of its screens' content, inside the page
// (outside, the page would cover it): e.g. an encrypted group this device can't read yet (#110).
import { getContext, setContext, type Snippet } from 'svelte';

const KEY = Symbol('page-notice');

/** For the screens below: what to show, read each time so it can come and go */
export const providePageNotice = (notice: () => Snippet | undefined) => setContext(KEY, notice);

export const usePageNotice = () =>
	getContext<(() => Snippet | undefined) | undefined>(KEY) ?? (() => undefined);
