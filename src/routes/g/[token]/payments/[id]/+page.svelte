<script lang="ts">
	import { resolve } from '$app/paths';
	import AppPage from '#lib/components/AppPage.svelte';
	import DeleteEntry from '#lib/components/group/DeleteEntry.svelte';
	import PaymentForm from '#lib/components/payment/PaymentForm.svelte';
	import { amountInputValue } from '#lib/money.ts';
	import { isUnreadable } from '#lib/expense/check-details.ts';
	import { m } from '#lib/paraglide/messages.js';
	import type { PageProps } from './$types';

	let { data, form }: PageProps = $props();

	const locked = $derived(isUnreadable(data.payment));

	const values = $derived(
		form?.values ?? {
			from: data.payment.paidBy,
			to: data.payment.splits[0]?.memberId ?? '',
			amount: amountInputValue(data.payment.amountCents, data.group.currency),
			date: data.payment.date
		}
	);
</script>

<svelte:head>
	<title>{m.edit_payment()} – {data.group.name}</title>
</svelte:head>

<AppPage
	title={m.edit_payment()}
	back={{ href: resolve('/g/[token]', { token: data.group.shareToken }), label: data.group.name }}
>
	<!-- This device can't read it yet (#110, #395): the notice above says how; no form showing 0 -->
	{#if locked}
		<p class="mx-4 mt-2 text-sm text-muted" role="status">{m.locked_entry()}</p>
	{:else}
		<PaymentForm
			token={data.group.shareToken}
			members={data.members}
			currency={data.group.currency}
			{values}
			paymentId={data.payment.id}
			error={form?.error}
			submitLabel={m.save()}
		/>
	{/if}
	<DeleteEntry label={m.delete_payment()} question={m.delete_payment_confirm()} />
</AppPage>
