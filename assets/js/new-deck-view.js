import { decks } from "./decks.js";

const deckForm = document.querySelector("#new-deck-form");
const deckSubmitBtn = document.querySelector(".new-deck-view__submit-btn");
const deckTextarea = document.querySelector('[name="deckData"]');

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

deckForm.addEventListener("submit", function (e) {
  e.preventDefault();

  const formData = new FormData(e.target);
  const values = Object.fromEntries(formData.entries());
  const jsonData = JSON.parse(values.deckData);
  const name = jsonData.name.trim();
  const id = `${slugify(name)}-${Date.now()}`;
  const normalizedColor = normalizeColor(values.color);

  decks.push({
    id,
    color: normalizedColor,
    name,
    cards: jsonData.cards,
  });

  window.location.hash = `deck/${id}`;
});

export { disableSubmitBtn };
