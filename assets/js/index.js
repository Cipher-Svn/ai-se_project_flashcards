import { decks, getDeckByID, getCarouselTitleString } from "./decks.js";
import { stringToHex, hexToString, removeColorClasses } from "./colors.js";
import { renderCarouselView } from "./carousel.js";

const template = document.querySelector("#deck-template");
const list = document.querySelector("ul.gallery__list");

function createDeckEl(item) {
  const cloneEl = template.content.querySelector(".card").cloneNode(true);
  cloneEl.querySelector(".card__title").textContent = item.name;
  cloneEl.querySelector(".card__link").href = `#carousel/${item.id}`;
  let colorName = hexToString(item.color);
  let cardClr = `card_color_${colorName}`;
  cloneEl.querySelector(".card__count").textContent =
    `${item.cards.length} cards`;
  cloneEl.classList.add(cardClr);
  const deleteBtnEl = cloneEl.querySelector(".card__delete-btn");
  deleteBtnEl.addEventListener("click", () => {
    cloneEl.remove();
  });
  return cloneEl;
}

function renderDeckEl(item) {
  const deckEl = createDeckEl(item);
  list.prepend(deckEl);
}

const homeSection = document.querySelector("#home");
const aboutSection = document.querySelector("#about");
const notFoundSection = document.querySelector("#not-found");
const carouselSection = document.querySelector("#carousel");
const mainEl = document.querySelector(".page__main-content");

function renderHomeView() {
  homeSection.style.display = "block";
  aboutSection.style.display = "none";
  notFoundSection.style.display = "none";
  carouselSection.style.display = "none";
  mainEl.classList.remove(
    "page__main-content_location_about",
    "page__main-content_location_carousel",
    "page__main-content_location_not-found",
  );
  mainEl.classList.add("page__main-content_location_home");
}

function renderAboutView() {
  homeSection.style.display = "none";
  aboutSection.style.display = "block";
  notFoundSection.style.display = "none";
  carouselSection.style.display = "none";
  mainEl.classList.remove(
    "page__main-content_location_home",
    "page__main-content_location_carousel",
    "page__main-content_location_not-found",
  );
  mainEl.classList.add("page__main-content_location_about");
}

function renderNotFoundView() {
  homeSection.style.display = "none";
  aboutSection.style.display = "none";
  notFoundSection.style.display = "block";
  carouselSection.style.display = "none";
  mainEl.classList.remove(
    "page__main-content_location_home",
    "page__main-content_location_carousel",
    "page__main-content_location_about",
  );
  mainEl.classList.add("page__main-content_location_not-found");
}

function router() {
  const hash = window.location.hash.slice(1) || "home";

  if (hash === "home") {
    renderHomeView();
  } else if (hash.startsWith("carousel/")) {
    const deckId = hash.split("/")[1];
    const deck = getDeckByID(deckId);
    if (deck === undefined) {
      renderNotFoundView();
      return;
    }
    mainEl.classList.remove(
      "page__main-content_location_home",
      "page__main-content_location_not-found",
      "page__main-content_location_about",
    );
    mainEl.classList.add("page__main-content_location_carousel");
    homeSection.style.display = "none";
    aboutSection.style.display = "none";
    notFoundSection.style.display = "none";
    carouselSection.style.display = "flex";
    renderCarouselView(deck);
  } else {
    renderNotFoundView();
  }
}

window.addEventListener("DOMContentLoaded", router);
window.addEventListener("hashchange", router);

decks.forEach(renderDeckEl);
