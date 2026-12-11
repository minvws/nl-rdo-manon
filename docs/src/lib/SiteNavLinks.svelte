<script lang="ts">
  import type { HTMLAttributes } from "svelte/elements";
  import { resolve } from "$app/paths";
  import NavLink from "#lib/NavLink.svelte";

  let props: HTMLAttributes<HTMLElement> = $props();
</script>

<ul {...props}>
  <li><NavLink href={resolve("/")}>Home</NavLink></li>
  <li><NavLink href={resolve("/getting-started")}>Aan de slag</NavLink></li>
  <li><NavLink href={resolve("/library")}>Bibliotheek</NavLink></li>
  <li><NavLink href={resolve("/utility")}>Utility Classes</NavLink></li>
  <li><NavLink href={resolve("/examples")}>Voorbeelden</NavLink></li>
</ul>

<ul>
  <li><a href="https://github.com/minvws/nl-rdo-manon/" target="_blank">GitHub ↗</a></li>
</ul>
