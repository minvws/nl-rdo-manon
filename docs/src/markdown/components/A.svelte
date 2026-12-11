<script lang="ts">
  import { resolvePath } from "#lib/paths.js";
  import type { HTMLAnchorAttributes } from "svelte/elements";

  let { href, children, ...rest }: HTMLAnchorAttributes = $props();
  let rebasedHref = $derived(href && href.startsWith("/") ? resolvePath(href) : href);
</script>

<a href={rebasedHref} {...rest}>
  {@render children?.()}
</a>
