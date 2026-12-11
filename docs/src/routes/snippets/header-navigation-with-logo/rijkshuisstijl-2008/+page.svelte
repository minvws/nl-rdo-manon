<script>
  import { page } from "$app/state";
  import { onMount } from "svelte";
  import { initCollapsible } from "#lib/manon.js";
  onMount(initCollapsible);
</script>

<header>
  <a href="#main-content" class="button focus-only skip-to-content">Ga direct naar inhoud</a>
  <a
    href={page.url.pathname}
    class="logo"
    aria-label="Logo bedrijfs- of product-naam, ga naar de homepage van bedrijfs- of product-naam"
  >
    <img src="$img/ro-logo.svg" alt="Logo Rijksoverheid" />
    Rijksoverheid
  </a>

  <a href="#main-content" class="button focus-only skip-to-content">Ga direct naar inhoud</a>

  <nav
    data-open-label="Menu"
    data-close-label="Sluit menu"
    data-media="(min-width: 30rem)"
    aria-label="Hoofdnavigatie"
    class="collapsible"
  >
    <div class="content-wrapper">
      <div class="content-wrapper collapsing-element">
        <ul>
          <li><a href={page.url.pathname}>Voorbeeld-link 1</a></li>
          <li><a href={page.url.pathname}>Voorbeeld-link 2</a></li>
          <li><a href={page.url.pathname}>Voorbeeld-link 3</a></li>
        </ul>
      </div>
    </div>
  </nav>
</header>

<main id="main-content"></main>
