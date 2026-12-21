import { decks, getDeckByID } from "./decks.js";
import { addCardColorClass } from "./colors.js";
import { renderCarouselView } from "./carousel.js";
import { renderDeckView } from "./deck-view.js";
import { disableSubmitBtn } from "./new-deck-view.js";

const deckTemplate = document.querySelector("#deck-template");
const homeSection = document.querySelector("#home");
const homeList = homeSection.querySelector(".gallery__list");
const deckViewSection = document.querySelector("#deck-view");
const practiceButton = deckViewSection.querySelector(".gallery__practice-btn");
const aboutSection = document.querySelector("#about");
const notFoundSection = document.querySelector("#not-found");
const carouselSection = document.querySelector("#carousel");
const newDeckView = document.querySelector("#new-deck-view");
const newDeckButton = document.querySelector("#home .gallery__new-card-btn");
const mainEl = document.querySelector(".page__main-content");
const pageEl = document.querySelector(".page");
const viewSections = [
  homeSection,
  deckViewSection,
  aboutSection,
  notFoundSection,
  carouselSection,
  newDeckView,
];
const locationClasses = [
  "page__main-content_location_home",
  "page__main-content_location_deck",
  "page__main-content_location_about",
  "page__main-content_location_not-found",
  "page__main-content_location_carousel",
  "page__main-content_location_new-deck-view",
];

let currentDeck = null;

function createDeckEl(deck) {
  const cloneEl = deckTemplate.content.querySelector(".card").cloneNode(true);
  cloneEl.dataset.deckId = deck.id;
  cloneEl.querySelector(".card__title").textContent = deck.name;
  cloneEl.querySelector(".card__link").href = `#deck-view/${deck.id}`;
  cloneEl.querySelector(".card__count").textContent =
    `${deck.cards.length} cards`;
  addCardColorClass(cloneEl, deck.color);
  cloneEl
    .querySelector(".card__delete-btn")
    .addEventListener("click", (event) => {
      event.stopPropagation();
      cloneEl.remove();
    });
  return cloneEl;
}

function renderDeckEl(deck) {
  homeList.prepend(createDeckEl(deck));
}

function showSection(section, location) {
  if (section !== deckViewSection) {
    currentDeck = null;
  }
  pageEl.classList.toggle(
    "page_no-mobile-bar",
    section === carouselSection || section === notFoundSection,
  );
  viewSections.forEach((viewSection) => {
    viewSection.style.display = "none";
  });
  section.style.display = section === carouselSection ? "flex" : "block";
  mainEl.classList.remove(...locationClasses);
  mainEl.classList.add(`page__main-content_location_${location}`);
}

function renderHomeView() {
  showSection(homeSection, "home");
}

function showDeckView(deck) {
  currentDeck = deck;
  renderDeckView(deck);
  showSection(deckViewSection, "deck");
}

function renderAboutView() {
  showSection(aboutSection, "about");
}

function renderNotFoundView() {
  showSection(notFoundSection, "not-found");
}

function renderNewDeckView() {
  showSection(newDeckView, "new-deck-view");
}

function router() {
  const hash = window.location.hash.slice(1) || "home";
  const [route, deckId] = hash.split("/");

  if (route === "home") {
    renderHomeView();
  } else if (route === "new-deck-view") {
    renderNewDeckView();
    disableSubmitBtn();
  } else if (route === "about") {
    renderAboutView();
  } else if ((route === "deck-view" || route === "deck") && deckId) {
    const deck = getDeckByID(deckId);
    if (deck) {
      showDeckView(deck);
    } else {
      renderNotFoundView();
    }
  } else if (route === "carousel" && deckId) {
    const deck = getDeckByID(deckId);
    if (!deck) {
      renderNotFoundView();
    } else if (deck.cards.length === 0) {
      showDeckView(deck);
    } else {
      showSection(carouselSection, "carousel");
      renderCarouselView(deck);
    }
  } else {
    renderNotFoundView();
  }
}

practiceButton.addEventListener("click", () => {
  if (currentDeck && !practiceButton.disabled) {
    window.location.hash = `carousel/${currentDeck.id}`;
  }
});

newDeckButton.addEventListener("click", () => {
  window.location.hash = "new-deck-view";
});

window.addEventListener("DOMContentLoaded", router);
window.addEventListener("hashchange", router);

decks.forEach(renderDeckEl);
