<script lang="ts">
	import { resolve } from '$app/paths';
	import { page } from '$app/state';
	import { List, ListItem } from 'konsta/svelte';
	import EmptyState from '#lib/components/EmptyState.svelte';
	import IconBadge from '#lib/components/IconBadge.svelte';
	import AnimatedAmount from '#lib/components/AnimatedAmount.svelte';
	import { whenVisible } from '#lib/actions/when-visible.ts';
	import { entryOf, longPress } from '#lib/actions/long-press.ts';
	import EntryMenu, { type MenuItem } from '#lib/components/EntryMenu.svelte';
	import SwipeRow from '#lib/components/SwipeRow.svelte';
	import { watchPending } from '#lib/offline/pending.svelte.ts';

	import { categoryIcons } from '#lib/expense/category-style.ts';
	import { formatDistance, formatFuel } from '#lib/expense/driving.ts';
	import { EXPENSES_PER_PAGE } from '#lib/group/expense-pages.ts';
	import { namesById, type Member } from '#lib/group/members.ts';
	import { groupByMonth } from '#lib/group/months.ts';
	import Icon from '#lib/components/Icon.svelte';
	import { entryRuns } from '#lib/group/entry-runs.ts';
	import { OlderEntries } from '#lib/group/older-entries.svelte.ts';
	import { uniqueById } from '#lib/unique.ts';
	import type { ListEntry } from '#lib/server/expense-entries.ts';
	import { transitionName } from '#lib/motion/in-place-transition.ts';
	import { m } from '#lib/paraglide/messages.js';
	import { getLocale } from '#lib/paraglide/runtime.js';
	import { formatAmount } from '#lib/money.ts';
	import { shownAmount } from '#lib/shown-money.ts';
	import { isUnreadable } from '#lib/expense/check-details.ts';

	type Entry = ListEntry;

	type Props = {
		token: string;
		currency: string;
		members: Member[];
		/** The newest entries, from the server */
		entries: Entry[];
		/** Whether there are older entries */
		hasMore: boolean;
		/** Only the expenses matching this, when searching (#68) */
		query?: string;
		/** The server can't search an encrypted group: everything loads, and it's searched here (#110) */
		searchHere?: boolean;
		/** Just added: it glows as it comes in (#291) */
		fresh?: string;
		/** ...and already came in, as the form turning into it: only the glow */
		morphed?: boolean;
	};

	let {
		token,
		currency,
		members,
		entries,
		hasMore,
		query = '',
		searchHere = false,
		fresh,
		morphed = false
	}: Props = $props();
	const glow = (id: string) =>
		id === fresh ? (morphed ? 'just-added just-arrived' : 'just-added') : undefined;

	// Older pages load while scrolling (seamless); the link is the fallback without JS
	const older = new OlderEntries(
		(offset) =>
			`${resolve('/g/[token]/entries', { token })}?${new URLSearchParams({ offset: String(offset), q: query })}`
	);
	// What's on this device and not on the server yet (#347): deleted ones are gone from the list
	// already, new ones are in their place, marked as not synced
	const waiting = watchPending((items) => items.filter((item) => item.token === token));
	const deleting = $derived(
		new Set(
			waiting.items
				.filter((item) => item.kind === 'delete' && item.target)
				.map((item) => item.target!)
		)
	);
	const previews = $derived(
		waiting.items.flatMap((item) => (item.preview && !item.failed ? [item.preview] : []))
	);
	// Only new ones join the list; a change shows on the entry it's about, if that's still there
	const additions = $derived(
		waiting.items.flatMap((item) =>
			['add', 'pay'].includes(item.kind ?? 'add') && item.preview && !item.failed
				? [item.preview]
				: []
		)
	);
	const pending = $derived(new Set(previews.map((entry) => entry.id)));
	const loaded = $derived.by(() => {
		// Changed here: as changed, its comments and receipts as they were
		const known = uniqueById([...entries, ...older.items]).map((entry) => {
			const changed = previews.find((preview) => preview.id === entry.id);
			return changed ? { ...changed, comments: entry.comments, receipts: entry.receipts } : entry;
		});
		const added = additions.filter((entry) => !known.some((other) => other.id === entry.id));
		// Newest first, as the server sorts them; a new one goes before others of its day
		const all = added.length
			? [...added, ...known].sort((a, b) => b.date.localeCompare(a.date))
			: known;
		return all.filter((entry) => !deleting.has(entry.id));
	});
	const wanted = $derived(query.trim().toLocaleLowerCase());
	const expenses = $derived(
		searchHere && wanted
			? loaded.filter((entry) =>
					`${entry.title} ${entry.notes ?? ''}`.toLocaleLowerCase().includes(wanted)
				)
			: loaded
	);
	const more = $derived(older.more ?? hasMore);
	const loadOlder = () => older.load(loaded.length);
	$effect(() => {
		if (searchHere && wanted && more && !older.loading && !older.failed) void loadOlder();
	});

	const names = $derived(namesById(members));

	// Within a month the day is enough ("Thu 23"); the month is the heading (SP-20)
	const utc = (date: string) => new Date(`${date}T00:00:00Z`);
	const dayFormat = new Intl.DateTimeFormat(getLocale(), {
		weekday: 'short',
		day: 'numeric',
		timeZone: 'UTC'
	});
	const monthFormat = new Intl.DateTimeFormat(getLocale(), { month: 'long', timeZone: 'UTC' });
	const monthYearFormat = new Intl.DateTimeFormat(getLocale(), {
		month: 'long',
		year: 'numeric',
		timeZone: 'UTC'
	});
	const thisYear = new Date().getUTCFullYear();
	const formatDate = (date: string) => dayFormat.format(utc(date));
	const formatMonth = (month: string) => {
		const date = utc(`${month}-01`);
		return (date.getUTCFullYear() === thisYear ? monthFormat : monthYearFormat).format(date);
	};
	const months = $derived(groupByMonth(expenses));
	const nameOf = (id: string | undefined) => (id && names.get(id)) || '?';

	// Payments (B-4) read "Ben paid Anna" and link to their own screen
	const titleOf = (entry: Entry) =>
		entry.type === 'payment'
			? m.payment_title({ from: nameOf(entry.paidBy), to: nameOf(entry.recipient) })
			: entry.title;
	const subtitleOf = (entry: Entry) =>
		entry.type === 'payment'
			? formatDate(entry.date)
			: [
					pending.has(entry.id) && m.pending_title(),
					formatDate(entry.date),
					paidLine(entry),
					entry.odometerM && formatDistance(entry.odometerM, getLocale(), page.data.units),
					entry.fuelMl && formatFuel(entry.fuelMl, getLocale(), page.data.units),
					entry.notes && m.has_note(),
					entry.receipts > 0 && m.has_receipt(),
					entry.comments === 1 && m.has_comment(),
					entry.comments > 1 && m.has_comments({ count: entry.comments })
				]
					.filter(Boolean)
					.join(' · ');
	// "Anna paid €90", or "Anna and Ben paid €90" when several did (#39)
	const listFormat = new Intl.ListFormat(getLocale(), { type: 'conjunction' });
	// Still sealed: this device can't read it yet (#110), so its money isn't known, not 0
	const unread = (entry: Entry) => isUnreadable(entry);
	function paidLine(entry: Entry) {
		const amount = unread(entry) ? m.locked_text() : shownAmount(entry.amountCents, currency);
		return entry.payers?.length
			? m.expense_paid_by_several({
					names: listFormat.format(entry.payers.map((payer) => nameOf(payer.memberId))),
					amount
				})
			: entry.originalCurrency && entry.originalAmountCents
				? m.expense_paid_original({
						name: nameOf(entry.paidBy),
						original: formatAmount(entry.originalAmountCents, entry.originalCurrency, getLocale()),
						amount
					})
				: m.expense_paid_by({ name: nameOf(entry.paidBy), amount });
	}
	const hrefOf = (entry: Entry) =>
		entry.type === 'payment'
			? resolve('/g/[token]/payments/[id]', { token, id: entry.id })
			: resolve('/g/[token]/expenses/[id]', { token, id: entry.id });

	// Press and hold an entry: what to do with it
	let held = $state<Entry | null>(null);
	const menuItems = (entry: Entry): MenuItem[] => {
		const payment = entry.type === 'payment';
		return [
			{ label: payment ? m.edit_payment() : m.edit_expense(), href: hrefOf(entry), icon: 'edit' },
			{
				label: payment ? m.delete_payment() : m.delete_expense(),
				action: `${hrefOf(entry)}?/delete`,
				announce: payment ? undefined : 'changed',
				offline: { token, kind: 'delete', target: entry.id, title: titleOf(entry) },
				destructive: true,
				icon: 'delete'
			}
		];
	};
	const hold = (target: Element) => {
		const id = entryOf(target);
		held = loaded.find((entry) => entry.id === id) ?? null;
	};
</script>

{#if expenses.length}
	<section class="rows-rise" aria-label={m.expenses_title()} use:longPress={hold}>
		{#each months as group (group.month)}
			<h3 class="mx-8 mt-6 mb-2 text-sm font-medium text-muted first:mt-2">
				{formatMonth(group.month)}
			</h3>
			<div class="flex flex-col gap-2">
				{#each entryRuns(group.entries) as run (run[0].id)}
					{#if run[0].type === 'payment'}
						{@const payment = run[0]}
						<!-- Money that changed hands, not something bought: not in a card with the expenses -->
						<ul class="mx-4">
							<SwipeRow
								items={pending.has(payment.id) ? [] : menuItems(payment)}
								class={glow(payment.id)}
								style={transitionName('expense', payment.id)}
								data-entry={payment.id}
							>
								<!-- eslint-disable-next-line svelte/no-navigation-without-resolve -- resolved in hrefOf -->
								<!-- Not on the server yet: no screen of its own to open (#347) -->
								<a
									href={pending.has(payment.id) ? undefined : hrefOf(payment)}
									aria-label={[
										titleOf(payment),
										subtitleOf(payment),
										pending.has(payment.id) && m.pending_title()
									]
										.filter(Boolean)
										.join(', ')}
									class={[
										'flex min-h-10 items-center gap-3 px-2 text-xs text-muted active:opacity-70',
										pending.has(payment.id) && 'opacity-60'
									]}
								>
									<span class="h-px flex-1 bg-current/15"></span>
									<Icon name="payment" size={14} />
									<span class="truncate">{titleOf(payment)}</span>
									<span class="flex-none font-medium tabular-nums">
										{#if unread(payment)}{m.locked_text()}{:else}<AnimatedAmount
												amount={payment.amountCents}
												{currency}
											/>{/if}
									</span>
									<span class="h-px flex-1 bg-current/15"></span>
								</a>
							</SwipeRow>
						</ul>
					{:else}
						<List strong inset class="!my-0">
							{#each run as expense (expense.id)}
								<SwipeRow
									items={pending.has(expense.id) ? [] : menuItems(expense)}
									class={glow(expense.id)}
									style={transitionName('expense', expense.id)}
									data-entry={expense.id}
								>
									<ListItem
										component="div"
										link={!pending.has(expense.id)}
										href={pending.has(expense.id) ? undefined : hrefOf(expense)}
										title={titleOf(expense)}
										subtitle={subtitleOf(expense)}
									>
										{#snippet media()}
											<IconBadge name={categoryIcons[expense.category ?? 'other']} />
										{/snippet}
										{#snippet after()}
											{#if unread(expense)}
												<span class="text-sm text-muted">{m.locked_text()}</span>
											{:else if expense.yourSide === null}
												<span class="text-sm text-muted">{m.side_not_involved()}</span>
											{:else if expense.yourSide === 0 && expense.payers?.length}
												<!-- Everyone paid their own share (#301) -->
												<span class="text-sm text-muted">{m.side_paid_own()}</span>
											{:else if expense.yourSide >= 0}
												<span class="text-sm font-medium tone-positive tabular-nums">
													<AnimatedAmount
														amount={expense.yourSide}
														{currency}
														label={(amount) => m.side_lent({ amount })}
													/>
												</span>
											{:else}
												<span class="text-sm font-medium tone-negative tabular-nums">
													<AnimatedAmount
														amount={-expense.yourSide}
														{currency}
														label={(amount) => m.side_borrowed({ amount })}
													/>
												</span>
											{/if}
										{/snippet}
									</ListItem>
								</SwipeRow>
							{/each}
						</List>
					{/if}
				{/each}
			</div>
		{/each}
	</section>
	{#if more}
		<p
			class="-mt-4 mb-8 text-center text-sm"
			aria-live="polite"
			use:whenVisible={{ onVisible: loadOlder, key: expenses.length }}
		>
			{#if older.loading}
				<span class="text-muted">{m.expenses_loading()}</span>
			{:else}
				<!-- A plain link without JS (?show= renders more on the server); the href is
				     resolve() plus a query string, which the lint rule can't see -->
				<!-- eslint-disable svelte/no-navigation-without-resolve -->
				<a
					href={`${resolve('/g/[token]', { token })}?show=${expenses.length + EXPENSES_PER_PAGE}`}
					class="inline-block rounded-full px-4 py-2 font-medium text-accent dark:text-accent-night"
					data-sveltekit-reset="false"
					data-sveltekit-replacestate
					onclick={(event) => {
						event.preventDefault();
						loadOlder();
					}}>{older.failed ? m.expenses_retry() : m.expenses_show_more()}</a
				>
				<!-- eslint-enable svelte/no-navigation-without-resolve -->
			{/if}
		</p>
	{/if}
{:else}
	<EmptyState text={query ? m.search_none({ query }) : m.expenses_empty()} />
{/if}

<EntryMenu
	title={held ? titleOf(held) : null}
	items={held ? menuItems(held) : []}
	onClose={() => (held = null)}
/>
