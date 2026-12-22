const menuButton = document.querySelector('.mobile-menu-button');
const navigation = document.querySelector('#spark-navigation');

if (menuButton && navigation) {
  menuButton.addEventListener('click', () => {
    const isOpen = navigation.classList.toggle('is-open');

    menuButton.setAttribute('aria-expanded', isOpen);
    menuButton.setAttribute(
      'aria-label',
      isOpen ? 'Stäng menyn' : 'Öppna menyn'
    );

    menuButton.textContent = isOpen ? '✕' : '☰';
  });
}