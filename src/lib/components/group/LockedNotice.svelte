<script lang="ts">
	// An encrypted group this device has no key for (#110): the text can't be read until the
	// full link, with its key, has been opened here. Pasting it does the same. Leaving it, or
	// deleting it when nobody else is in it, doesn't need it read.
	import { invalidateAll } from '$app/navigation';
	import PlainField from '#lib/components/fields/PlainField.svelte';
	import ThemeMotif from '#lib/components/illustrations/ThemeMotif.svelte';
	import { isKey } from '#lib/crypto/seal.ts';
	import { rememberKey } from '#lib/crypto/keyring.ts';
	import { syncKeys } from '#lib/crypto/vault.ts';
	import { m } from '#lib/paraglide/messages.js';
	import { Button } from 'konsta/svelte';
	import { onMount } from 'svelte';
	import Icon from '#lib/components/Icon.svelte';
	import { continueWithPasskey, passkeysSupported } from '#lib/passkeys.ts';
	import DeleteGroup from './DeleteGroup.svelte';
	import LeaveGroup from './LeaveGroup.svelte';

	type Props = {
		keyId: string;
		groupId: string;
		/** Whether you're in this group: then you can leave it, unread */
		member: boolean;
		/** ...and the only one who joined: then you can delete it too */
		alone: boolean;
	};
	let { keyId, groupId, member, alone }: Props = $props();

	let wrong = $state(false);
	let canUsePasskey = $state(false);
	onMount(() => (canUsePasskey = passkeysSupported()));

	/** Your passkey may carry the key for this device (#298); says so when it couldn't */
	let passkeyProblem = $state<'no-secret' | 'not-opened' | null>(null);
	async function unlock() {
		const result = await continueWithPasskey().catch(() => null);
		passkeyProblem = result === 'no-secret' || result === 'not-opened' ? result : null;
		await invalidateAll();
	}

	async function pasted(event: Event & { currentTarget: HTMLInputElement }) {
		const key = /key=([\w-]{43})/.exec(event.currentTarget.value)?.[1];
		if (!isKey(key) || (await rememberKey(key)) !== keyId) {
			wrong = true;
			return;
		}
		wrong = false;
		await syncKeys().catch(() => {});
		await invalidateAll();
	}
</script>

<div class="mx-4 mt-2 flex flex-col gap-2 rounded-xl bg-current/[0.07] p-3.5" role="status">
	<div class="self-center"><ThemeMotif moment="locked" /></div>
	<p class="font-medium">{m.locked_title()}</p>
	<p class="text-sm text-muted">{m.locked_intro()}</p>
	<p class="text-sm text-muted">{m.locked_other_device()}</p>
	{#if canUsePasskey}
		<Button rounded tonal small inline type="button" class="gap-1.5 self-start" onclick={unlock}>
			<Icon name="passkey" size={16} />
			{m.locked_passkey()}
		</Button>
		{#if passkeyProblem}
			<p class="text-sm tone-destructive" role="alert">
				{passkeyProblem === 'no-secret'
					? m.locked_passkey_no_secret()
					: m.locked_passkey_not_opened()}
			</p>
		{/if}
	{/if}
	<PlainField label={m.locked_paste()}>
		{#snippet children(id)}
			<input {id} autocomplete="off" oninput={pasted} />
		{/snippet}
		{#snippet below()}
			{#if wrong}<p class="text-sm tone-destructive" role="alert">{m.locked_wrong()}</p>{/if}
		{/snippet}
	</PlainField>
</div>
{#if member}
	<div class="mt-2">
		<LeaveGroup {groupId} />
		{#if alone}<DeleteGroup {groupId} name={m.locked_text()} />{/if}
	</div>
{/if}
