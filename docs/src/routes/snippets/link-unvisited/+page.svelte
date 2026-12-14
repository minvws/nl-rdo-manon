<script>
  import { currentPage } from "#lib/currentPage.svelte.js";
  const current = currentPage();
</script>

<main>
  <section class="visually-grouped">
    <p>
      Bezoek <a href={current.hrefUnvisited}>Link</a>,
      <a href={current.hrefUnvisited} class="focus">Focus</a>,
      <a href={current.hrefUnvisited} class="hover">Hover</a>,
      <a href={current.hrefUnvisited} class="active">Active</a>,
      <a href={current.hrefUnvisited} class="focus hover">Focus Hover</a> of
      <a href={current.hrefUnvisited} class="focus active">Focus Active</a>.
    </p>
  </section>
</main>
