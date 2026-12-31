import { decks } from "./decks.js";

const deckForm = document.querySelector("#new-deck-form");
const deckSubmitBtn = document.querySelector(".new-deck-view__submit-btn");
const deckTextarea = document.querySelector('[name="deckData"]');
const errorModal = document.querySelector("#error-modal");
const errorMessage = errorModal.querySelector(".modal__error");
const closeModalBtn = errorModal.querySelector(".modal__close");

function closeModal(modal) {
  modal.classList.remove("modal_visible");
}

function disableSubmitBtn() {
  deckSubmitBtn.disabled = false;
}

function normalizeColor(color) {
  return color.trim().toLowerCase();
}

function slugify(value) {
  return value
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

function showError(message) {
  errorModal.classList.add("modal_visible");
  errorMessage.textContent = message;
}

function validateName(name) {
  if (typeof name != "string" || name.length < 2 || name.length > 80) {
    return null;
  }
  return name;
}

function parseJSON(jsonString) {
  try {
    return JSON.parse(jsonString);
  } catch (error) {
    return null;
  }
}

closeModalBtn.addEventListener("click", function () {
  closeModal(errorModal);
});

deckForm.addEventListener("submit", function (e) {
  e.preventDefault();

  const formData = new FormData(e.target);
  const values = Object.fromEntries(formData.entries());
  const normalizedColor = normalizeColor(values.color);

  let isValid = true;

  const jsonData = parseJSON(values.deckData);
  if (jsonData === null) {
    isValid = false;
    showError("JSON parsing failed");
    return;
  }

  const name = validateName(jsonData.name);
  if (name === null) {
    isValid = false;
    showError("name must be a string between 2 and 80 characters");
    return;
  }

  if (
    typeof jsonData.color !== "string" ||
    normalizedColor !== normalizeColor(jsonData.color)
  ) {
    isValid = false;
    showError("invalid color scheme");
    return;
  }

  if (!Array.isArray(jsonData.cards)) {
    isValid = false;
    showError("cards must be an array");
    return;
  }

  const id = `${slugify(name)}-${Date.now()}`;

  decks.push({
    id,
    color: normalizedColor,
    name,
    cards: jsonData.cards,
  });

  window.location.hash = `deck/${id}`;
});

export { disableSubmitBtn };
