/* AJOUT AU PANIER (BOUTONS SIMPLES) */

// Sélection de tous les boutons "Ajouter au panier"
const addButtons = document.querySelectorAll(".add-btn");

// Ajout d'un événement au clic
addButtons.forEach(btn => {
    btn.addEventListener("click", () => {
        alert("Produit ajouté au panier 🛒");
    });
});


/* FILTRAGE DES PRODUITS (BOUTIQUE) */

document.addEventListener("DOMContentLoaded", function () {

    // Boutons de filtre (ex: Tous, Colliers, Bracelets...)
    const filterButtons = document.querySelectorAll(".filter-btn");

    // Cartes produits
    const products = document.querySelectorAll(".product-card");

    filterButtons.forEach(button => {
        button.addEventListener("click", function () {

            // Gestion du bouton actif
            filterButtons.forEach(btn => btn.classList.remove("active"));
            this.classList.add("active");

            // Récupération du filtre sélectionné
            const filter = this.getAttribute("data-filter");

            // Affichage / masquage des produits
            products.forEach(product => {
                const category = product.getAttribute("data-category");

                if (filter === "all" || category === filter) {
                    product.style.display = "block";
                } else {
                    product.style.display = "none";
                }
            });
        });
    });
});


/* FONCTION PANIER (LOCALSTORAGE)*/

/**
 * Ajoute un produit au panier
 * @param {string} name - Nom du produit
 * @param {number} price - Prix du produit
 * @param {string} image - Image du produit
 */
function addToCart(name, price, image) {

    // Récupération du panier existant ou création d'un panier vide
    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    // Ajout du produit
    cart.push({
        name: name,
        price: price,
        image: image
    });

    // Sauvegarde dans le localStorage
    localStorage.setItem("cart", JSON.stringify(cart));

    // Mise à jour du compteur du panier (si présent)
    if (typeof updateCartCount === "function") {
        updateCartCount();
    }

    // Confirmation utilisateur
    alert("Produit ajouté au panier 🛒");
}
