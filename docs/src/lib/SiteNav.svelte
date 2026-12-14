<script lang="ts">
  import { resolve } from "$app/paths";
  import { onMount } from "svelte";
  import SiteNavLinks from "#lib/SiteNavLinks.svelte";
  import { initCollapsible } from "#lib/manon.js";
  onMount(initCollapsible);
</script>

<div class="collapsing-element">
  <SiteNavLinks />
</div>
