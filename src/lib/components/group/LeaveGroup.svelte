<script lang="ts">
	// Leave a group: it's no longer yours, and your member stays as "not here yet", with what you
	// paid and owe. Asks first. Works on a group this device can't read, too (#110).
	import { forgetGroup } from '#lib/device.ts';
	import { tabAction } from '#lib/group/tabs.ts';
	import { m } from '#lib/paraglide/messages.js';
	import ConfirmDelete from './ConfirmDelete.svelte';

	let { groupId }: { groupId: string } = $props();
</script>

<ConfirmDelete
	label={m.leave_group_button()}
	title={m.leave_group_title()}
	confirmLabel={m.leave_group_button()}
	action={tabAction('leaveGroup', 'group')}
	onSubmit={() => forgetGroup(groupId)}
>
	<p class="text-sm">{m.leave_group_explain()}</p>
</ConfirmDelete>
