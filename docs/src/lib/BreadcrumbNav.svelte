<script lang="ts">
  import { resolvePath } from "./paths.js";
  import { page } from "$app/state";
  import { getBreadcrumbs } from "#lib/breadcrumbs.js";
  import NavLink from "./NavLink.svelte";
  let breadcrumbs = $derived(getBreadcrumbs(page.route.id, page.data.breadcrumbNames));
</script>

{#if breadcrumbs.length > 1}
  <nav aria-label="Kruimelpad" class="breadcrumb-bar">
    <div>
      <ul>
        {#each breadcrumbs as crumb}
          <li><NavLink href={resolvePath(crumb.route)}>{crumb.name}</NavLink></li>
        {/each}
      </ul>
    </div>
  </nav>
{/if}
