// @ts-check

/**
 * Fallback for the invoker commands `command="show-modal"` and
 * `command="close"` on a `<button commandfor="…">` that controls a
 * `<dialog>`. Browsers that support invoker commands handle these buttons
 * themselves; there this module does nothing.
 *
 * One click listener on the document handles all buttons, also buttons that
 * are added to the page later.
 */

var isListening = false;

initDialogs();

export function initDialogs() {
  if (isListening) {
    return;
  }
  document.addEventListener("click", onClick);
  isListening = true;
}

/**
 * @returns {boolean}
 */
export function supportsInvokerCommands() {
  return "commandForElement" in HTMLButtonElement.prototype;
}

/**
 * @param {MouseEvent} event
 */
function onClick(event) {
  if (supportsInvokerCommands() || !(event.target instanceof Element)) {
    return;
  }

  var button = event.target.closest("button[commandfor][command]");
  if (!(button instanceof HTMLButtonElement)) {
    return;
  }

  var dialog = document.getElementById(button.getAttribute("commandfor") || "");
  if (!(dialog instanceof HTMLDialogElement)) {
    return;
  }

  var command = (button.getAttribute("command") || "").toLowerCase();
  if (command === "show-modal" && !dialog.open) {
    showModal(dialog, button);
  } else if (command === "close" && dialog.open) {
    dialog.close(button.value);
  }
}

/**
 * Open the dialog as a modal. When it closes and focus is lost, move focus
 * back to the button that opened it. Safari does not focus a button on
 * click, so the browser cannot always restore focus by itself.
 *
 * @param {HTMLDialogElement} dialog
 * @param {HTMLButtonElement} opener
 */
function showModal(dialog, opener) {
  dialog.showModal();
  dialog.addEventListener(
    "close",
    function () {
      var active = document.activeElement;
      if (!active || active === document.body || dialog.contains(active)) {
        opener.focus();
      }
    },
    { once: true }
  );
}
