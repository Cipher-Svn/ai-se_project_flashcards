import { decks, getDeckByID, getCarouselTitleString } from "./decks.js";
import { stringToHex, hexToString, removeColorClasses } from "./colors.js";

function renderCarouselView(deck) {
  let currentIndex = 0;
  let showingQuestion = true;

  const carouselEl = document.querySelector(".carousel");
  const homeSection = document.querySelector("#home");
  const aboutSection = document.querySelector("#about");
  const notFoundSection = document.querySelector("#not-found");
  const leftBtn = carouselEl.querySelector(".carousel__btn_type_left");
  const rightBtn = carouselEl.querySelector(".carousel__btn_type_right");
  const carouselTitleEl = carouselEl.querySelector(".carousel__title");
  const carouselCardEl = carouselEl.querySelector(".carousel__card");
  const carouselTextEl = carouselEl.querySelector(".carousel__card-text");
  const carouselFlipEl = carouselEl.querySelector(".carousel__btn_type_flip");
  homeSection.style.display = "none";
  aboutSection.style.display = "none";
  notFoundSection.style.display = "none";
  carouselEl.style.display = "flex";

  function disableButton(buttonEl) {
    buttonEl.classList.add("carousel__btn_disabled");
    buttonEl.disabled = true;
  }
  function enableButton(buttonEl) {
    buttonEl.classList.remove("carousel__btn_disabled");
    buttonEl.removeAttribute("disabled");
  }

  function updateArrows() {
    if (currentIndex === 0) {
      disableButton(leftBtn);
    } else {
      enableButton(leftBtn);
    }

    if (currentIndex === deck.cards.length - 1) {
      disableButton(rightBtn);
    } else {
      enableButton(rightBtn);
    }
  }

  function updateDisplay() {
    const card = deck.cards[currentIndex];
    carouselTitleEl.textContent = getCarouselTitleString(deck, currentIndex);
    removeColorClasses(carouselCardEl);
    let colorName = hexToString(deck.color);
    let carouselClr = `carousel__card_color_${colorName}`;
    carouselCardEl.classList.add(carouselClr);
    if (showingQuestion) {
      carouselTextEl.textContent = card.question;
      carouselCardEl.classList.remove("carousel__card_color_white");
    } else {
      carouselTextEl.textContent = card.answer;
      carouselCardEl.classList.add("carousel__card_color_white");
    }
    updateArrows();
  }

  rightBtn.addEventListener("click", () => {
    if (currentIndex < deck.cards.length - 1) {
      currentIndex++;
      showingQuestion = true;
      updateDisplay();
    }
  });

  leftBtn.addEventListener("click", () => {
    if (currentIndex > 0) {
      showingQuestion = true;
      currentIndex--;
      updateDisplay();
    }
  });

  carouselFlipEl.addEventListener("click", () => {
    showingQuestion = !showingQuestion;
    updateDisplay();
  });

  updateDisplay();
}

export { renderCarouselView };
