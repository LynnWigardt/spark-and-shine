// Hämta de sparade favoriterna via localstorage.
let wishlist = JSON.parse(localStorage.getItem('wishlist')) || [];

// Sparar favoriterna i localstorage.
function saveWishlist() {
  localStorage.setItem('wishlist', JSON.stringify(wishlist));
}

// Uppdatera hjärtats utseende när en produkt är sparad eller inte.
function updateWishlistButtons() {
  const buttons = document.querySelectorAll('.wishlist-button');

  buttons.forEach((button) => {
    const productId = button.dataset.productId;
    const isSaved = wishlist.some(
      (product) => product.id === productId
    );

    button.textContent = isSaved ? '♥' : '♡';
    button.classList.toggle('is-saved', isSaved);
    button.setAttribute('aria-pressed', isSaved);
  });
}

// Lägger till eller tar bort en produkt från önskelistan.
document.addEventListener('click', (event) => {
  const button = event.target.closest('.wishlist-button');

  if (!button) return;

  const productId = button.dataset.productId;

  const existingProduct = wishlist.find(
    (product) => product.id === productId
  );

  if (existingProduct) {
    wishlist = wishlist.filter(
      (product) => product.id !== productId
    );
  } else {
    wishlist.push({
      id: productId,
      title: button.dataset.productTitle,
      url: button.dataset.productUrl,
      image: button.dataset.productImage
    });
  }

  saveWishlist();
  updateWishlistButtons();
});

// Visar vilka produkter som redan är sparade.
updateWishlistButtons();

// Visar sparade produkter på önskelistesidan.
function renderWishlistPage() {
  const wishlistContainer = document.querySelector('#wishlist-products');
  const emptyMessage = document.querySelector('#wishlist-empty');

  if (!wishlistContainer) return;

  // Töm innehållet innan produkterna visas på nytt
  wishlistContainer.innerHTML = '';

  // Visa meddelande om önskelistan är tom
  if (wishlist.length === 0) {
    emptyMessage.hidden = false;
    return;
  }

  emptyMessage.hidden = true;

  // Skapa ett produktkort för varje sparad produkt
  wishlist.forEach((product) => {
    const card = document.createElement('div');
    card.classList.add('wishlist-card');

    const link = document.createElement('a');
    link.href = product.url;

    const image = document.createElement('img');
    image.src = product.image;
    image.alt = product.title;

    const title = document.createElement('h3');
    title.textContent = product.title;

    const removeButton = document.createElement('button');
    removeButton.type = 'button';
    removeButton.textContent = 'Ta bort ♥';
    removeButton.classList.add('wishlist-remove');
    removeButton.dataset.productId = product.id;

    link.append(image, title);
    card.append(link, removeButton);
    wishlistContainer.appendChild(card);
  });
}

// Ta bort produkter från önskelistan
document.addEventListener('click', (event) => {
  const button = event.target.closest('.wishlist-remove');

  if (!button) return;

  const productId = button.dataset.productId;

  wishlist = wishlist.filter(
    (product) => product.id !== productId
  );

  saveWishlist();
  updateWishlistButtons();
  renderWishlistPage();
});

// Visa önskelistan när sidan laddas
renderWishlistPage();