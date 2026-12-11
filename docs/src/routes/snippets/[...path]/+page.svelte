<script lang="ts">
  import Snippet from "#lib/Snippet.svelte";
  import { page } from "$app/state";
  let path = $derived(page.params.path);
</script>

{#if path}
  <Snippet path={`${path}`} as="raw" />
{/if}
