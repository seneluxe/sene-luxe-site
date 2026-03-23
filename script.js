



// ==========================
// FILTRAGE PAR CATÉGORIE
// ==========================
function filterCategory(category) {
  const categories = document.querySelectorAll('.category');
  categories.forEach(cat => {
    cat.style.display = (category === 'all' || cat.dataset.category === category) ? "block" : "none";
  });
}

// ==========================
// PANIER
// ==========================
let cart = [];

function addToCart(product){
  cart.push(product);

  const cartCount = document.getElementById("cart-count");
  if(cartCount) cartCount.textContent = cart.length;

  const cartList = document.getElementById("cart");
  if(cartList){
    cartList.innerHTML = "";
    cart.forEach(item => {
      const li = document.createElement("li");
      li.textContent = item;
      cartList.appendChild(li);
    });
  }
}

function clearCart(){
  cart = [];
  const cartList = document.getElementById("cart");
  if(cartList) cartList.innerHTML = "";
  const cartCount = document.getElementById("cart-count");
  if(cartCount) cartCount.textContent = 0;
}

// ==========================
// RECHERCHE PRODUIT
// ==========================
function searchProduct(){
  const input = document.getElementById("searchInput").value.toLowerCase();
  const products = document.querySelectorAll(".product");
  products.forEach(product => {
    const name = product.querySelector("h3").textContent.toLowerCase();
    product.style.display = name.includes(input) ? "" : "none";
  });
}

const searchInput = document.getElementById("searchInput");
if(searchInput){
  searchInput.addEventListener("keyup", searchProduct);
}

// ==========================
// SCROLL PRODUITS
// ==========================
function scrollToProducts(){
  const section = document.querySelector(".products");
  if(section){
    section.scrollIntoView({ behavior: "smooth" });
  }
}

// ==========================
// MENUS (Se connecter, Aide, Panier)
// ==========================
function setupDropdown(buttonId, dropdownId){
  const btn = document.getElementById(buttonId);
  const dropdown = document.getElementById(dropdownId);
  if(!btn || !dropdown) return;

  btn.addEventListener("click", function(e){
    e.stopPropagation();
    dropdown.classList.toggle("hidden");
  });

  document.addEventListener("click", function(e){
    if(!btn.contains(e.target) && !dropdown.contains(e.target)){
      dropdown.classList.add("hidden");
    }
  });
}

// Initialiser les trois menus
setupDropdown("loginBtn", "loginDropdown");
setupDropdown("helpBtn", "helpDropdown");
setupDropdown("cartBtn", "cartDropdown");



const loginPopup = document.getElementById('loginPopup');
const overlay = document.getElementById('overlay');
const loginBtn = document.getElementById('loginBtn');

loginBtn.addEventListener('click', () => {
  loginPopup.style.display = 'block';
  overlay.style.display = 'block';
});

overlay.addEventListener('click', () => {
  loginPopup.style.display = 'none';
  overlay.style.display = 'none';
});




// Sélection des éléments du dropdown
const favCompte = document.getElementById('favCompte');
const favCommandes = document.getElementById('favCommandes');
const favFavoris = document.getElementById('favFavoris');

// Quand on clique dessus, le popup s'ouvre
favCompte.addEventListener("click", () => {
  window.location.href = "login.html?redirect=compte.html";
});

favCommandes.addEventListener("click", () => {
  window.location.href = "login.html?redirect=commandes.html";
});

favFavoris.addEventListener("click", () => {
  window.location.href = "login.html?redirect=favoris.html";
});



function redirectToLogin(page) {
  window.location.href = `login.html?redirect=${page}`;
}


const params = new URLSearchParams(window.location.search);
const redirectPage = params.get("redirect");

function loginSuccess(){
  // Après connexion, rediriger vers la page d'accueil
  window.location.href = "index.html";
}