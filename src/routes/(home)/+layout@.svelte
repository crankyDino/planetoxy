<script lang="ts">
  import Sidebar from "#lib/components/sidebar/sidebar.svelte";
  let { children } = $props();
</script>

<Sidebar />
{@render children()}
<!-- <slot /> -->
