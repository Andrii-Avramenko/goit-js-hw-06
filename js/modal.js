const modal = document.querySelector('[data-modal]')
const closeModalBtn = document.querySelector('[data-modal-close]');
const heroButton = document.querySelector('.hero-button')

function toggleModal() {
  modal.classList.toggle('hidden');
  document.body.classList.toggle('no-scroll');
}

heroButton.addEventListener('click', toggleModal)
closeModalBtn.addEventListener('click', toggleModal)