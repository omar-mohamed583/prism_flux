const burgerMenu = document.querySelector('.menu-burger');
const menu = document.querySelector('.navigation-links');

burgerMenu.addEventListener('click', () => {
  requestAnimationFrame(() => {
    if (!burgerMenu.classList.contains('open')) {

      menu.style.visibility = 'visible';
      menu.style.translate = '0 100%';
      menu.style.opacity = '1';
      burgerMenu.classList.toggle('open');
    } else {
      menu.style.translate = '-101% 100%';
      menu.style.visibility = 'hidden';
      menu.style.opacity = '0';
      burgerMenu.classList.toggle('open');
    }
  })
});

const carouselCards = [...document.querySelectorAll('.carousel .card')];
let counter = 0;

for (let i = 0; i < carouselCards.length; i++) {
  if (i === 3) {
    const cardRect = carouselCards[i].getBoundingClientRect();
    carouselCards[i].style.cssText += `--anchor-name: --card${i}; translate: ${counter + 70}px;`;
    counter += cardRect.width / 1.7 + 140;

  } else {
    const cardRect = carouselCards[i].getBoundingClientRect();
    carouselCards[i].style.cssText += `--anchor-name: --card${i}; translate: ${counter}px;`;
    counter += cardRect.width / 1.7;
  }
}

const leftCarouselBtn = document.querySelector('.carousel-buttons .left'),
  rightCarouselBtn = document.querySelector('.carousel-buttons .right');

let time, trans = true, transTime;

rightCarouselBtn.addEventListener('click', () => {
  trans = false;
  if (transTime) clearTimeout(transTime);
  transTime = setTimeout(() => trans = true, 2000)
  translateCarouselCards('right');
});

leftCarouselBtn.addEventListener('click', () => {
  trans = false;
  if (transTime) clearTimeout(transTime);
  transTime = setTimeout(() => trans = true, 2000)
  translateCarouselCards('left')
});

if (window.matchMedia('prefer-reduced-motion: no-preference')) {
  setInterval(() => {
    if (!trans) return;
    translateCarouselCards('left');
  }, 4000)
}

function translateCarouselCards(dir) {
  if (time) return;

  requestAnimationFrame(() => {

    if (dir === 'right') {
      const { opacity, transform, translate, scale, zIndex } = getComputedStyle(carouselCards[0]);

      for (let i = 0; i < carouselCards.length - 1; i++) {
        const { opacity, transform, translate, scale, zIndex } = getComputedStyle(carouselCards[i + 1]);

        carouselCards[i].style.opacity = opacity;
        carouselCards[i].style.transform = transform;
        carouselCards[i].style.translate = translate;
        carouselCards[i].style.zIndex = zIndex;
        carouselCards[i].style.scale = scale;
      }

      carouselCards[carouselCards.length - 1].style.opacity = opacity;
      carouselCards[carouselCards.length - 1].style.transform = transform;
      carouselCards[carouselCards.length - 1].style.translate = translate;
      carouselCards[carouselCards.length - 1].style.zIndex = zIndex;
      carouselCards[carouselCards.length - 1].style.scale = scale;

      time = setTimeout(() => {
        changeDom('right');
        time = null;
      }, 310);

    } else {
      const { opacity, transform, translate, scale, zIndex } = getComputedStyle(carouselCards[carouselCards.length - 1]);

      for (let i = carouselCards.length - 1; i > 0; i--) {
        const { opacity, transform, translate, scale, zIndex } = getComputedStyle(carouselCards[i - 1]);

        carouselCards[i].style.opacity = opacity;
        carouselCards[i].style.transform = transform;
        carouselCards[i].style.translate = translate;
        carouselCards[i].style.zIndex = zIndex;
        carouselCards[i].style.scale = scale;
      }

      carouselCards[0].style.opacity = opacity;
      carouselCards[0].style.transform = transform;
      carouselCards[0].style.translate = translate;
      carouselCards[0].style.zIndex = zIndex;
      carouselCards[0].style.scale = scale;

      time = setTimeout(() => {
        changeDom('left');
        time = null;
      }, 310);
    }
  })
}

function changeDom(dir) {
  const carousel = document.querySelector('.carousel .container-flex'),
    currentCarouselCards = [...document.querySelectorAll('.carousel .card')];

  requestAnimationFrame(() => {
    if (dir === 'right') {
      const lastEle = currentCarouselCards[carouselCards.length - 1];

      carousel.insertBefore(lastEle, currentCarouselCards[0]);
    } else {
      const lastEle = currentCarouselCards[0];

      carousel.insertAdjacentElement('beforeend', lastEle);
    }
  });
}

const categoryBtnsDiv = document.querySelector('.type-selection');

categoryBtnsDiv.addEventListener('click', e => {
  let activeCategory, activeLi;

  if (window.innerWidth > 820) {
    activeCategory = categoryBtnsDiv.querySelector('.active-btn')
  } else {
    activeLi = categoryBtnsDiv.querySelector('.active-li');
  }

  if (e.target === activeCategory || e.target === activeLi) return console.log('same');

  const { category } = e.target.dataset;

  if (activeCategory) {
    activeCategory.classList.remove('active-btn');
    e.target.classList.add('active-btn');

  } else {
    if (!e.target.closest('.selection-list')) return console.log('not li');
    const activeType = document.querySelector('.selected-type'),
      activeName = e.target.textContent;

    activeType.textContent = activeName;

    activeLi.classList.remove('active-li');
    e.target.classList.add('active-li');
  }

  filterCategory(category);
});

const ulButton = document.querySelector('.select button'),
  selectionList = document.querySelector('.selection-list');

ulButton.addEventListener('click', () => selectionList.classList.toggle('active'));

const cardsContainer = document.querySelector('.filtered-cards'),
  cards = [...cardsContainer.querySelectorAll('.card')];

function filterCategory(cat) {
  if (!cat) return console.log('No Category', cat);

  if (cat === 'all') {
    cards.forEach(card => card.classList.remove('hidden'))

  } else {
    cards.forEach(card => {
      if (card.classList.contains(cat)) card.classList.remove('hidden');
      else card.classList.add('hidden');
    });
  }
}