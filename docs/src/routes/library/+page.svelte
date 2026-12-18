<script module>
  export const breadcrumb = "Bibliotheek";
</script>

<script lang="ts">
  import { resolve } from "$app/paths";
</script>

<svelte:head>
  <title>Bibliotheek</title>
</svelte:head>

<main id="main-content" tabindex="-1">
  <section id="introduction">
    <h1 class="page-title">Bibliotheek</h1>
    <div class="content-wrapper">
      <p>
        Componenten zijn herbruikbare bouwstenen die gebruikt worden om de gebruikersinterface van
        een webapplicatie te bouwen. Ze zijn ontworpen om consistentie en herbruikbaarheid te
        bevorderen, en kunnen eenvoudig worden aangepast aan specifieke behoeften.
      </p>

      <section>
        <div class="column-2" id="layout">
          <div>
            <nav aria-labelledby="page-layout-heading">
              <h2 id="page-layout-heading">Page layout</h2>
              <ul>
                <li><a href={resolve("/library/layout/article")}>Article</a></li>
                <li><a href={resolve("/library/layout/main")}>Main</a></li>
                <li><a href={resolve("/library/layout/section")}>Section</a></li>
              </ul>
            </nav>
          </div>

          <div>
            <nav aria-labelledby="typography-heading">
              <h2 id="typography-heading">Typography</h2>
              <ul>
                <li><a href={resolve("/library/typography/de-emphasized")}>De-emphasized</a></li>
                <li><a href={resolve("/library/typography/emphasized")}>Emphasized</a></li>
                <li><a href={resolve("/library/typography/headings")}>Headings</a></li>
                <li>
                  <a href={resolve("/library/typography/max-line-length")}>Max line length</a>
                </li>
                <li><a href={resolve("/library/typography/nota-bene")}>Nota bene</a></li>
                <li><a href={resolve("/library/typography/paragraph")}>Paragraph</a></li>
                <li><a href={resolve("/library/typography/page-title")}>Page-title</a></li>
                <li><a href={resolve("/library/typography/slogan")}>Slogan</a></li>
              </ul>
            </nav>
          </div>
        </div>
      </section>

      <section id="components">
        <h2>Componenten</h2>
        <div class="column-3">
          <nav>
            <ul>
              <li><a href={resolve("/library/components/accordion")}>Accordion</a></li>
              <li><a href={resolve("/library/components/avatar")}>Avatar</a></li>
              <li><a href={resolve("/library/components/breadcrumb")}>Breadcrumb</a></li>
              <li><a href={resolve("/library/components/button")}>Button</a></li>
              <li><a href={resolve("/library/components/card")}>Card</a></li>
              <li><a href={resolve("/library/components/code")}>Code & Code block</a></li>
              <li><a href={resolve("/library/components/collapsible")}>Collapsible</a></li>
              <li>
                <a href={resolve("/library/components/collapsible-menu")}>Collapsible menu</a>
              </li>
              <li>
                <a href={resolve("/library/components/description-list")}>Description list</a>
              </li>
              <li><a href={resolve("/library/components/dialog")}>Dialog</a></li>
              <li><a href={resolve("/library/components/filter")}>Filter</a></li>
              <li><a href={resolve("/library/components/forms")}>Forms</a></li>
            </ul>
          </nav>
          <nav>
            <ul>
              <li><a href={resolve("/library/layout/footer")}>Footer</a></li>
              <li><a href={resolve("/library/components/header")}>Header</a></li>
              <li><a href={resolve("/library/components/hero")}>Hero</a></li>
              <li><a href={resolve("/library/components/icons")}>Icons</a></li>
              <li><a href={resolve("/library/components/image")}>Image</a></li>
              <li>
                <a href={resolve("/library/components/language-selector")}>Language selector</a>
              </li>
              <li><a href={resolve("/library/components/link")}>Link</a></li>
              <li><a href={resolve("/library/components/list")}>List</a></li>
              <li><a href={resolve("/library/components/login-meta")}>Login Meta</a></li>
              <li><a href={resolve("/library/components/logo")}>Logo</a></li>
              <li><a href={resolve("/library/components/navigation")}>Navigation</a></li>
            </ul>
          </nav>
          <nav>
            <ul>
              <li><a href={resolve("/library/components/notifications")}>Notifications</a></li>
              <li>
                <a href={resolve("/library/components/message-counter")}>Notificatie-teller</a>
              </li>
              <li><a href={resolve("/library/components/pagination")}>Pagination</a></li>
              <li><a href={resolve("/library/components/sidemenu")}>Sidemenu</a></li>
              <li><a href={resolve("/library/components/skip-to-content")}>Skip to content</a></li>
              <li><a href={resolve("/library/components/table")}>Table</a></li>
              <li><a href={resolve("/library/components/tabs")}>Tabs</a></li>
              <li><a href={resolve("/library/components/tag")}>Tag</a></li>
              <li><a href={resolve("/library/components/tags")}>Tags</a></li>
              <li><a href={resolve("/library/components/tile")}>Tile</a></li>
            </ul>
          </nav>
        </div>
      </section>
    </div>
  </section>
</main>
