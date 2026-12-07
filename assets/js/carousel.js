import { getCarouselTitleString } from "./decks.js";
import { hexToString, removeColorClasses } from "./colors.js";

function renderCarouselView(deck) {
  let currentIndex = 0;
  let showingQuestion = true;

  const carouselEl = document.querySelector(".carousel");
  const leftBtn = carouselEl.querySelector(".carousel__btn_type_left");
  const rightBtn = carouselEl.querySelector(".carousel__btn_type_right");
  const carouselTitleEl = carouselEl.querySelector(".carousel__title");
  const carouselCardEl = carouselEl.querySelector(".carousel__card");
  const carouselTextEl = carouselEl.querySelector(".carousel__card-text");
  const carouselFlipEl = carouselEl.querySelector(".carousel__btn_type_flip");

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

  rightBtn.onclick = () => {
    if (currentIndex < deck.cards.length - 1) {
      currentIndex++;
      showingQuestion = true;
      updateDisplay();
    }
  };

  leftBtn.onclick = () => {
    if (currentIndex > 0) {
      showingQuestion = true;
      currentIndex--;
      updateDisplay();
    }
  };

  carouselFlipEl.onclick = () => {
    showingQuestion = !showingQuestion;
    updateDisplay();
  };

  updateDisplay();
}

export { renderCarouselView };
