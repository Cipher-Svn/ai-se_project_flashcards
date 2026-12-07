import { addCardColorClass } from "./colors.js";

const flashcardTemplate = document.querySelector("#flashcard-template");
const homeList = document.querySelector("#home .gallery__list");
const deckViewSection = document.querySelector("#deck-view");
const deckViewTitle = deckViewSection.querySelector(".gallery__title");
const deckViewList = deckViewSection.querySelector(".gallery__list");
const practiceButton = deckViewSection.querySelector(".gallery__practice-btn");

function updateDeckCardCount(deck) {
  const deckEl = [...homeList.querySelectorAll(".card")].find(
    (element) => element.dataset.deckId === deck.id,
  );
  const countEl = deckEl?.querySelector(".card__count");
  if (countEl) {
    countEl.textContent = `${deck.cards.length} cards`;
  }
}

function createFlashcardEl(deck, card) {
  const cloneEl = flashcardTemplate.content
    .querySelector(".card")
    .cloneNode(true);
  const titleEl = cloneEl.querySelector(".card__title");
  const flipButton = cloneEl.querySelector(".card__flip-btn");

  titleEl.textContent = card.question;
  flipButton.setAttribute("aria-label", "Show answer");
  addCardColorClass(cloneEl, deck.color);

  let showingAnswer = false;
  flipButton.addEventListener("click", () => {
    showingAnswer = !showingAnswer;
    titleEl.textContent = showingAnswer ? card.answer : card.question;
    flipButton.setAttribute(
      "aria-label",
      showingAnswer ? "Show question" : "Show answer",
    );
  });

  cloneEl.querySelector(".card__delete-btn").addEventListener("click", () => {
    const cardIndex = deck.cards.findIndex(
      (deckCard) => deckCard.id === card.id,
    );
    if (cardIndex === -1) {
      return;
    }

    deck.cards.splice(cardIndex, 1);
    cloneEl.remove();
    updateDeckCardCount(deck);
    practiceButton.disabled = deck.cards.length === 0;
  });

  return cloneEl;
}

function renderDeckView(deck) {
  deckViewTitle.textContent = deck.name;
  deckViewList.replaceChildren();
  deck.cards.forEach((card) => {
    deckViewList.append(createFlashcardEl(deck, card));
  });
  practiceButton.disabled = deck.cards.length === 0;
}

export { renderDeckView };
