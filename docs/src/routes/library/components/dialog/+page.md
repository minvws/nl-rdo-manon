---
title: Dialog
breadcrumb: Dialog
nav:
  - Introductie: "#introduction"
  - Snelstart: "#quickstart"
  - Toegankelijkheid: "#accessibility"
  - Werken zonder JavaScript: "#no-javascript"
  - Voorbeelden: "#examples"
---

<h2 id="introduction">Introductie</h2>

Een dialog toont een bevestiging of een klein formulier boven de pagina. De
gebruiker handelt eerst de dialog af en gaat daarna verder op de pagina.
Gebruik een dialog spaarzaam, bijvoorbeeld om een destructieve actie te laten
bevestigen.

Het component gebruikt het `<dialog>`-element van de browser. Een knop opent en
sluit de dialog met de attributen `commandfor` en `command` (invoker commands).
De browser regelt dan zelf de focus, de toets Escape en het inert maken van de
rest van de pagina.

<h2 id="quickstart">Snelstart</h2>

SCSS importeren:

```scss
@use "@minvws/manon/components/dialog";
```

JavaScript importeren:

```javascript
import "@minvws/manon/js/dialog.js";
```

`dialog.js` is een terugvaloptie voor browsers die invoker commands nog niet
ondersteunen. In browsers die ze wel ondersteunen doet het script niets.

### Benodigde stappen

1.  Geef de `<dialog>` een unieke `id`.
2.  Zet op de knop die de dialog opent `commandfor="{id}"` en
    `command="show-modal"`.
3.  Zet op elke knop die de dialog sluit `commandfor="{id}"` en
    `command="close"`.
4.  Geef elke knop met `commandfor` het attribuut `type="button"`, ook binnen
    een `<form>`. Anders verstuurt de knop het formulier.
5.  Begin de dialog met een kop en verwijs ernaar met `aria-labelledby`.
6.  Zorg dat er altijd een knop is waarmee de gebruiker de dialog sluit zonder
    de actie uit te voeren, zoals "Annuleren".

<h2 id="accessibility">Toegankelijkheid</h2>

- Een bevestiging krijgt `role="alertdialog"` en verwijst met
  `aria-describedby` naar de tekst met de vraag. Een screenreader leest de kop
  en de vraag dan voor zodra de dialog opent.
- Zet `autofocus` op het element dat de focus krijgt als de dialog opent. Bij
  een bevestiging is dat de knop die de actie annuleert, zodat Enter nooit per
  ongeluk de actie uitvoert. Bij een formulier is dat het eerste veld.
- Escape sluit de dialog. Een klik naast de dialog sluit hem niet, zodat een
  half ingevuld formulier niet verloren gaat.
- Als de dialog sluit, gaat de focus terug naar de knop die hem opende.
- Een sluitknop met alleen een icoon krijgt een tekst voor hulptechnologie, zoals
  "Sluiten". Manon maakt deze knop minimaal 24 bij 24 pixels.
- De dialog past op een scherm van 320 pixels breed. Is de inhoud hoger dan het
  scherm, dan scrollt de inhoud binnen de dialog.

<h2 id="no-javascript">Werken zonder JavaScript</h2>

Browsers die invoker commands ondersteunen openen en sluiten de dialog ook
zonder JavaScript.

Een browser zonder ondersteuning voor invoker commands heeft `dialog.js` nodig.
Werkt de JavaScript daar niet, dan doet de knop die de dialog opent niets. Dit is
een uitzondering op [werken zonder JavaScript](/getting-started/installation#no-javascript).
Bied voor een essentiële actie daarom ook een route zonder dialog aan,
bijvoorbeeld een aparte bevestigingspagina.

<h2 id="examples">Voorbeelden</h2>

In de voorbeelden sluit `method="dialog"` de dialog bij het versturen. Gebruik in
een applicatie de echte actie van het formulier, bijvoorbeeld `method="post"`.

<h3 id="confirm">Bevestiging</h3>

<button type="button" commandfor="dialog-confirm" command="show-modal">
  Zaak afsluiten
</button>

<dialog
  id="dialog-confirm"
  role="alertdialog"
  aria-labelledby="dialog-confirm-title"
  aria-describedby="dialog-confirm-description"
>
  <h2 id="dialog-confirm-title">Zaak afsluiten</h2>
  <p id="dialog-confirm-description">Weet je zeker dat je deze zaak wilt afsluiten?</p>
  <form method="dialog">
    <div class="button-container">
      <button type="submit" value="confirm">Ja, afsluiten</button>
      <button
        type="button"
        class="secondary"
        commandfor="dialog-confirm"
        command="close"
        autofocus
      >
        Annuleren
      </button>
    </div>
  </form>
</dialog>

```html
<button type="button" commandfor="dialog-confirm" command="show-modal">Zaak afsluiten</button>

<dialog
  id="dialog-confirm"
  role="alertdialog"
  aria-labelledby="dialog-confirm-title"
  aria-describedby="dialog-confirm-description"
>
  <h2 id="dialog-confirm-title">Zaak afsluiten</h2>
  <p id="dialog-confirm-description">Weet je zeker dat je deze zaak wilt afsluiten?</p>
  <form method="dialog">
    <div class="button-container">
      <button type="submit" value="confirm">Ja, afsluiten</button>
      <button type="button" class="secondary" commandfor="dialog-confirm" command="close" autofocus>
        Annuleren
      </button>
    </div>
  </form>
</dialog>
```

<h3 id="destructive-confirm">Destructieve bevestiging</h3>

Gebruik de [destructieve knop](/library/components/button/button-destructive)
voor een actie die gegevens verwijdert.

<button type="button" class="destructive" commandfor="dialog-destructive" command="show-modal">
  Verwijderen
</button>

<dialog
  id="dialog-destructive"
  role="alertdialog"
  aria-labelledby="dialog-destructive-title"
  aria-describedby="dialog-destructive-description"
>
  <h2 id="dialog-destructive-title">Document verwijderen</h2>
  <p id="dialog-destructive-description">
    Weet je zeker dat je dit document wilt verwijderen? Dit kan niet ongedaan
    worden gemaakt.
  </p>
  <form method="dialog">
    <div class="button-container">
      <button type="submit" class="destructive" value="delete">Ja, verwijderen</button>
      <button
        type="button"
        class="secondary"
        commandfor="dialog-destructive"
        command="close"
        autofocus
      >
        Annuleren
      </button>
    </div>
  </form>
</dialog>

```html
<button type="button" class="destructive" commandfor="dialog-destructive" command="show-modal">
  Verwijderen
</button>

<dialog
  id="dialog-destructive"
  role="alertdialog"
  aria-labelledby="dialog-destructive-title"
  aria-describedby="dialog-destructive-description"
>
  <h2 id="dialog-destructive-title">Document verwijderen</h2>
  <p id="dialog-destructive-description">
    Weet je zeker dat je dit document wilt verwijderen? Dit kan niet ongedaan worden gemaakt.
  </p>
  <form method="dialog">
    <div class="button-container">
      <button type="submit" class="destructive" value="delete">Ja, verwijderen</button>
      <button
        type="button"
        class="secondary"
        commandfor="dialog-destructive"
        command="close"
        autofocus
      >
        Annuleren
      </button>
    </div>
  </form>
</dialog>
```

<h3 id="form">Dialog met formulier en sluitknop</h3>

Een sluitknop in de kop is optioneel. Plaats de kop en de sluitknop samen in een
`<header>`.

<button type="button" commandfor="dialog-form" command="show-modal">
  Notitie toevoegen
</button>

<dialog id="dialog-form" aria-labelledby="dialog-form-title">
  <header>
    <h2 id="dialog-form-title">Notitie toevoegen</h2>
    <button type="button" class="icon-only" commandfor="dialog-form" command="close">
      <span class="icon icon-close" aria-hidden="true"></span>Sluiten
    </button>
  </header>
  <form method="dialog">
    <div>
      <label for="dialog-form-note">Notitie</label>
      <textarea id="dialog-form-note" name="note" autofocus></textarea>
    </div>
    <div class="button-container">
      <button type="submit" value="save">Opslaan</button>
      <button type="button" class="secondary" commandfor="dialog-form" command="close">
        Annuleren
      </button>
    </div>
  </form>
</dialog>

```html
<button type="button" commandfor="dialog-form" command="show-modal">Notitie toevoegen</button>

<dialog id="dialog-form" aria-labelledby="dialog-form-title">
  <header>
    <h2 id="dialog-form-title">Notitie toevoegen</h2>
    <button type="button" class="icon-only" commandfor="dialog-form" command="close">
      <span class="icon icon-close" aria-hidden="true"></span>Sluiten
    </button>
  </header>
  <form method="dialog">
    <div>
      <label for="dialog-form-note">Notitie</label>
      <textarea id="dialog-form-note" name="note" autofocus></textarea>
    </div>
    <div class="button-container">
      <button type="submit" value="save">Opslaan</button>
      <button type="button" class="secondary" commandfor="dialog-form" command="close">
        Annuleren
      </button>
    </div>
  </form>
</dialog>
```
