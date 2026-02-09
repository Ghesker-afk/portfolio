const navbar = document.querySelector('[data-navbar]');
const navTogglerElements = document.querySelectorAll('[data-nav-toggler');
const overlay = document.querySelector('[data-overlay]');
const themeBtn = document.querySelector('#theme-btn');
const body = document.querySelector('body');

function handleElementsOnClick(elements, eventType, callbackFunction) {
  for(let i = 0; i < elements.length; i++) {
    elements[i].addEventListener(eventType, callbackFunction);
  }
}

function handleToggleNavbar() {
  navbar.classList.toggle('active');
  overlay.classList.toggle('active');
}

handleElementsOnClick(navTogglerElements, 'click', handleToggleNavbar);

themeBtn.addEventListener('click', () => {
  if (body.getAttribute('class') === 'black') {
    body.classList.remove('black');
    body.classList.add('blue');
  } else if (body.getAttribute('class') === 'blue') {
    body.classList.remove('blue');
    body.classList.add('violet');
  } else if (body.getAttribute('class') === 'violet') {
    body.classList.remove('violet');
    body.classList.add('black');
  }
});