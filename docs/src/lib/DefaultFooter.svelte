<script lang="ts">
  import { resolve } from "$app/paths";
  import SiteNavLinks from "#lib/SiteNavLinks.svelte";
</script>

<footer class="icore-open">
  <span class="slogan">Manon - iCore Open thema</span>
  <nav aria-label="main navigation">
    <SiteNavLinks />
  </nav>
</footer>

<footer class="rijkshuisstijl-2008">
  <div class="content-wrapper">
    <span class="slogan">Manon - Rijkshuisstijl 2008 thema</span>
    <nav aria-label="main navigation">
      <SiteNavLinks />
    </nav>
  </div>
</footer>

<footer class="kat">
  <div class="content-wrapper">
    <span class="slogan">Manon - Kat thema</span>
    <nav aria-label="main navigation">
      <SiteNavLinks />
    </nav>
  </div>
</footer>
