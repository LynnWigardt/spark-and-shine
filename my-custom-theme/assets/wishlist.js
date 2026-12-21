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