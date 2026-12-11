import { afterEach, beforeAll, expect, test, vi } from "vitest";
import { getByRole, getByText } from "@testing-library/dom";
import { render } from "../vitest.setup.js";
import { initDialogs, supportsInvokerCommands } from "../js/dialog.js";

// jsdom has no showModal() and close(): give the dialog element a minimal
// version of both, so the tests can check what dialog.js calls.
beforeAll(() => {
  Object.assign(HTMLDialogElement.prototype, {
    showModal: vi.fn(function () {
      this.setAttribute("open", "");
    }),
    close: vi.fn(function (returnValue) {
      this.removeAttribute("open");
      this.returnValue = returnValue;
      this.dispatchEvent(new Event("close"));
    }),
  });
  if (!("open" in HTMLDialogElement.prototype)) {
    Object.defineProperty(HTMLDialogElement.prototype, "open", {
      get() {
        return this.hasAttribute("open");
      },
      configurable: true,
    });
  }
});

afterEach(() => {
  vi.clearAllMocks();
  delete HTMLButtonElement.prototype.commandForElement;
});

const confirmMarkup = `
  <button type="button" commandfor="confirm-dialog" command="show-modal">
    Verwijderen
  </button>
  <dialog
    id="confirm-dialog"
    role="alertdialog"
    aria-labelledby="confirm-dialog-title"
    aria-describedby="confirm-dialog-description"
  >
    <h2 id="confirm-dialog-title">Zaak verwijderen</h2>
    <p id="confirm-dialog-description">Weet je het zeker?</p>
    <div class="button-container">
      <button type="button" class="destructive" commandfor="confirm-dialog" command="close" value="confirm">
        Ja, verwijderen
      </button>
      <button type="button" commandfor="confirm-dialog" command="close" value="cancel">
        Annuleren
      </button>
    </div>
  </dialog>`;

test("opens the dialog as a modal", async () => {
  const { container, user } = render(confirmMarkup);
  const dialog = container.querySelector("dialog");

  await user.click(getByRole(container, "button", { name: "Verwijderen" }));

  expect(HTMLDialogElement.prototype.showModal).toHaveBeenCalledOnce();
  expect(dialog).toHaveAttribute("open");
});

test("closes the dialog with the value of the button", async () => {
  const { container, user } = render(confirmMarkup);
  const dialog = container.querySelector("dialog");

  await user.click(getByRole(container, "button", { name: "Verwijderen" }));
  await user.click(getByText(container, "Annuleren"));

  expect(dialog).not.toHaveAttribute("open");
  expect(dialog.returnValue).toBe("cancel");
});

test("moves focus back to the opener when focus is lost on close", async () => {
  const { container, user } = render(confirmMarkup);
  const opener = getByRole(container, "button", { name: "Verwijderen" });

  await user.click(opener);
  document.activeElement.blur();
  container.querySelector("dialog").close();

  expect(opener).toHaveFocus();
});

test("moves focus back to the opener when focus is in the dialog on close", async () => {
  const { container, user } = render(confirmMarkup);
  const opener = getByRole(container, "button", { name: "Verwijderen" });

  await user.click(opener);
  await user.click(getByText(container, "Annuleren"));

  expect(opener).toHaveFocus();
});

test("keeps focus where it is when it moved outside the dialog", async () => {
  const { container, user } = render(
    confirmMarkup + `<a href="#elsewhere">Elders</a>`
  );
  const link = getByRole(container, "link", { name: "Elders" });

  await user.click(getByRole(container, "button", { name: "Verwijderen" }));
  link.focus();
  container.querySelector("dialog").close();

  expect(link).toHaveFocus();
});

test("does not open a dialog that is already open", async () => {
  const { container, user } = render(confirmMarkup);
  container.querySelector("dialog").setAttribute("open", "");

  await user.click(getByRole(container, "button", { name: "Verwijderen" }));

  expect(HTMLDialogElement.prototype.showModal).not.toHaveBeenCalled();
});

test("does not close a dialog that is already closed", async () => {
  const { container, user } = render(confirmMarkup);

  await user.click(getByText(container, "Annuleren"));

  expect(HTMLDialogElement.prototype.close).not.toHaveBeenCalled();
});

test("ignores a click outside a command button", async () => {
  const { container, user } = render(
    confirmMarkup + `<button type="button">Iets anders</button>`
  );

  await user.click(getByRole(container, "button", { name: "Iets anders" }));
  await user.click(getByText(container, "Zaak verwijderen"));

  expect(HTMLDialogElement.prototype.showModal).not.toHaveBeenCalled();
  expect(HTMLDialogElement.prototype.close).not.toHaveBeenCalled();
});

test("ignores a button whose target is missing or not a dialog", async () => {
  const { container, user } = render(`
    <button type="button" commandfor="missing" command="show-modal">Ontbreekt</button>
    <button type="button" commandfor="not-a-dialog" command="show-modal">Geen dialog</button>
    <div id="not-a-dialog"></div>`);

  await user.click(getByRole(container, "button", { name: "Ontbreekt" }));
  await user.click(getByRole(container, "button", { name: "Geen dialog" }));

  expect(HTMLDialogElement.prototype.showModal).not.toHaveBeenCalled();
});

test("ignores an unknown command", async () => {
  const { container, user } = render(`
    <button type="button" commandfor="dialog" command="toggle-popover">Anders</button>
    <dialog id="dialog"></dialog>`);

  await user.click(getByRole(container, "button", { name: "Anders" }));

  expect(HTMLDialogElement.prototype.showModal).not.toHaveBeenCalled();
  expect(HTMLDialogElement.prototype.close).not.toHaveBeenCalled();
});

test("handles a click on an element inside the button", async () => {
  const { container, user } = render(`
    <button type="button" commandfor="dialog" command="show-modal">
      <span>Openen</span>
    </button>
    <dialog id="dialog"></dialog>`);

  await user.click(getByText(container, "Openen"));

  expect(HTMLDialogElement.prototype.showModal).toHaveBeenCalledOnce();
});

test("handles a button that is added to the page later", async () => {
  const { container, user } = render(`<dialog id="dialog"></dialog>`);
  container.insertAdjacentHTML(
    "afterbegin",
    `<button type="button" commandfor="dialog" command="show-modal">Later</button>`
  );

  await user.click(getByRole(container, "button", { name: "Later" }));

  expect(HTMLDialogElement.prototype.showModal).toHaveBeenCalledOnce();
});

test("leaves the buttons to the browser when it supports invoker commands", async () => {
  HTMLButtonElement.prototype.commandForElement = null;
  const { container, user } = render(confirmMarkup);

  await user.click(getByRole(container, "button", { name: "Verwijderen" }));

  expect(supportsInvokerCommands()).toBe(true);
  expect(HTMLDialogElement.prototype.showModal).not.toHaveBeenCalled();
});

test("adds the click listener only once", async () => {
  initDialogs();
  initDialogs();
  const { container, user } = render(confirmMarkup);

  await user.click(getByRole(container, "button", { name: "Verwijderen" }));

  expect(HTMLDialogElement.prototype.showModal).toHaveBeenCalledOnce();
});
