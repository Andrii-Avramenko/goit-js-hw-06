import './modal'
const heroButton = document.querySelector('.hero-button')

const heroButtonTexts = [
  "Спробувати",
  "Увійти в бета-тест",
  "Розпочати",
  "Запустити демо",
  "Створити свій перший проєкт",
  "Поринути в майбутнє",
  "Тестувати зараз",
  "Долучитися",
  "Перевірити можливості",
  "Почати свій успіх"
];

function typewriter(array, speed, pause) {
  let textIndex = 0;
  let charIndex = 0;

  function type() {
    const currentText = array[textIndex];
    heroButton.textContent = currentText.slice(0, charIndex);
    charIndex += 1;

    if (charIndex <= currentText.length) {
      setTimeout(type, speed);
    } else {
      setTimeout(() => {
        charIndex = 0;
        textIndex = (textIndex + 1) % array.length;
        type();
      }, pause);
    }
  }

  type();
}

typewriter(heroButtonTexts, 100, 2500);