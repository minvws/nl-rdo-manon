---
title: Accordeon
breadcrumb: Accordeon
nav:
  - Introductie: "#introduction"
  - Snelstart: "#quickstart"
  - Toegankelijkheid: "#accessibility"
  - Voorbeelden: "#examples"
---

<h2 id="introduction">Introductie</h2>

Een accordeon biedt een verticale keuzelijst die je per onderdeel kunt
openklappen om meer informatie te tonen. Elk onderdeel is een native
`<details>`-element met een `<summary>`. De browser regelt het open- en
dichtklappen, ook zonder JavaScript.

<h2 id="quickstart">Snelstart</h2>

SCSS importeren:

```scss
@use "@minvws/manon/components/accordion";
```

Er is geen JavaScript nodig.

### Benodigde stappen

1.  Maak per onderdeel een `details`-element, direct binnen het element met
    de class `accordion`. Bij een `ul.accordion` staat elk `details`-element in
    een eigen `li`.
2.  Plaats als eerste kind een `summary` met daarin een kop (`h2` t/m `h6`,
    passend binnen de kopstructuur van de pagina). Bijvoorbeeld een
    omschrijvende titel of een vraag. Deze tekst is zichtbaar als het onderdeel
    gesloten is. Zorg ervoor dat de gebruiker op basis van deze tekst kan
    bepalen of de onderliggende informatie waardevol is.
3.  Groepeer de uitklapbare content binnen een `div` direct na de `summary`.

<div class="explanation">
<span class="notification-type">
    <span class="icon icon-informative" aria-hidden="true"></span>
    Aandachtspunten
  </span>
  <p>Alle onderdelen zijn standaard gesloten. Voeg het <code>open</code>-attribuut toe aan een <code>details</code>-element om dat onderdeel opengeklapt te tonen.</p>
  <p>Geef de <code>details</code>-elementen van één accordeon hetzelfde <code>name</code>-attribuut als er maar één onderdeel tegelijk open mag staan. Opent de gebruiker een onderdeel, dan sluit de browser het onderdeel dat open stond.</p>
  <p>Zet geen <code>button</code>, <code>aria-expanded</code> of <code>aria-controls</code> in je HTML. De <code>summary</code> is zelf de knop en de browser geeft de open- of gesloten toestand door aan hulpsoftware.</p>
</div>

<h2 id="accessibility">Toegankelijkheid</h2>

- De `summary` is met het toetsenbord te bedienen: <kbd>Tab</kbd> geeft focus,
  <kbd>Enter</kbd> en <kbd>Spatie</kbd> klappen het onderdeel open of dicht.
- Hulpsoftware leest de `summary` voor als knop, met de toestand open of
  gesloten.
- De kop in de `summary` houdt het onderdeel in de kopstructuur van de pagina,
  zodat gebruikers van een schermlezer via de koppen door de pagina kunnen
  navigeren. Let op: VoiceOver in Safari kondigt de kop binnen een `summary`
  niet altijd als kop aan. De tekst en de knop blijven wel beschikbaar.
- Zoeken in de pagina (<kbd>Ctrl</kbd>+<kbd>F</kbd>) vindt ook tekst in een
  gesloten onderdeel. De browser klapt dat onderdeel dan open.

<h2 id="examples">Voorbeelden</h2>

### Voorbeeld: `ul`

<Components.Snippet path="accordion/ul.html" as="raw"/>

<Components.Snippet path="accordion/ul.html" as="code" language="html" />

### Voorbeeld: `div`

<Components.Snippet path="accordion/div.html" as="raw"/>

<Components.Snippet path="accordion/div.html" as="code" language="html" />

### Voorbeeld: `section`

<Components.Snippet path="accordion/section.html" as="raw"/>

<Components.Snippet path="accordion/section.html" as="code" language="html" />

### Voorbeeld: één onderdeel tegelijk open

Met hetzelfde `name`-attribuut op elk `details`-element staat er maar één
onderdeel tegelijk open.

```html
<div class="accordion">
  <details name="veelgestelde-vragen" open>
    <summary><h3>Vraag 1</h3></summary>
    <div><p>Antwoord 1</p></div>
  </details>
  <details name="veelgestelde-vragen">
    <summary><h3>Vraag 2</h3></summary>
    <div><p>Antwoord 2</p></div>
  </details>
</div>
```
