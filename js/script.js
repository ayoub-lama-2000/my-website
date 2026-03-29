// script.js - JavaScript for Auraléa website

    document.querySelectorAll('.category-card').forEach(card => {
        const gallery = card.querySelector('.gallery');
        const track = gallery.querySelector('.gallery-track');
        const slides = gallery.querySelectorAll('.slide');
        let index = 0;
        
        gallery.addEventListener('mouseenter', () => {
            gallery.timer = setInterval(() => {
                index = (index + 1) % slides.length;
                track.style.transform = `translateX(-${index * 100}%)`;
            }, 1200); 
        });
        gallery.addEventListener('mouseleave', () => {
            clearInterval(gallery.timer);
            index = 0;
            track.style.transform = `translateX(0)`;
        });
    });
    // Récupération du bouton
const darkModeToggle = document.getElementById("darkModeToggle");
const body = document.body;

// Vérifie si l'utilisateur avait déjà activé le dark mode
if (localStorage.getItem("darkMode") === "enabled") {
    body.classList.add("dark-mode");
}

// Au clic sur le bouton
darkModeToggle.addEventListener("click", () => {
    body.classList.toggle("dark-mode");

    // Sauvegarde ou supprime la préférence
    if (body.classList.contains("dark-mode")) {
        localStorage.setItem("darkMode", "enabled");
    } else {
        localStorage.removeItem("darkMode");
    }
});


// Sample products data
const products = [
    {
        id: 1,
        name: "Collier Ashanti",
        price: 150,
        image: "",
        description: "Un collier traditionnel inspiré des motifs Ashanti du Ghana. Fabriqué à la main avec des perles et des métaux précieux, ce collier symbolise la force et la royauté.",
        category: "Colliers"
    },
    {
        id: 2,
        name: "Boucles d'Oreilles Maasai",
        price: 80,
        image: "",
        description: "Des boucles d'oreilles élégantes inspirées des traditions Maasai. Ornées de perles colorées et de motifs géométriques, elles apportent une touche de couleur vibrante.",
        category: "Boucles d'Oreilles"
    },
    {
        id: 3,
        name: "Bracelet Yoruba",
        price: 60,
        image: "",
        description: "Un bracelet finement travaillé inspiré de l'art Yoruba du Nigeria. Fabriqué avec des matériaux durables, il représente l'harmonie et la créativité.",
        category: "Bracelets"
    },
    {
        id: 4,
        name: "Collier Zulu",
        price: 120,
        image: "",
        description: "Un collier traditionnel Zulu d'Afrique du Sud, orné de perles et de coquillages. Chaque pièce raconte une histoire ancestrale.",
        category: "Colliers"
    },
    {
        id: 5,
        name: "Boucles d'Oreilles Berbère",
        price: 90,
        image: "",
        description: "Des boucles d'oreilles délicates inspirées des motifs Berbères du Maroc. Argent et turquoise pour une élégance intemporelle.",
        category: "Boucles d'Oreilles"
    },
    {
        id: 6,
        name: "Bracelet Kongo",
        price: 70,
        image: "",
        description: "Un bracelet robuste des traditions Kongo, symbole de protection et de force spirituelle.",
        category: "Bracelets"
    }
];




// Load featured products in index.html
function loadFeaturedProducts() {
    const featuredGrid = document.getElementById('featured-products');
    if (featuredGrid) {
        const featuredProducts = products.slice(0, 3);
        featuredProducts.forEach(product => {
            const card = document.createElement('div');
            card.className = 'col-md-4';
            card.innerHTML = `
                <div class="product-card">
                    <img src="${product.image}" alt="${product.name}">
                    <div class="product-overlay">
                        <h5 class="product-title">${product.name}</h5>
                        <p class="product-price">${product.price}€</p>
                        <p class="text-sm opacity-75 mb-3">${product.description.substring(0, 100)}...</p>
                        <button class="btn btn-secondary me-2" onclick="window.location.href='product.html?id=${product.id}'">View Details</button>
                        <button class="btn btn-primary" onclick="addToCart(${product.id})">Add to Cart</button>
                    </div>
                </div>
            `;
            featuredGrid.appendChild(card);
        });
    }
}

// Filter products
function setupFilters() {
    const filterButtons = document.querySelectorAll('.filter-btn');
    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            filterButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');
            const category = button.getAttribute('data-category');
            loadProducts(category);
        });
    });
}



// Form validation for contact.html
function validateContactForm() {
    const form = document.getElementById('contact-form');
    if (form) {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            const name = document.getElementById('name').value.trim();
            const email = document.getElementById('email').value.trim();
            const message = document.getElementById('message').value.trim();

            if (!name || !email || !message) {
                alert('Please fill in all fields.');
                return;
            }

            if (!/\S+@\S+\.\S+/.test(email)) {
                alert('Please enter a valid email address.');
                return;
            }

            alert('Message sent successfully!');
            form.reset();
        });
    }
}

// Initialize functions based on page
document.addEventListener('DOMContentLoaded', function() {
    loadProducts();
    loadProductDetails();
    validateContactForm();
    setupFilters();
    updateCartCount();
    loadFeaturedProducts();
    
    // Carousel functionality for categories
    const categories = document.querySelectorAll('.col-6.col-md-3 button');
    categories.forEach(button => {
        const container = button.querySelector('.carousel-container');
        if (container) {
            const images = container.querySelectorAll('.carousel-image');
            if (images.length > 0) {
                images[0].classList.add('active');
            }
            if (images.length > 1) {
                let currentIndex = 0;
                let interval;
                function showImage(index) {
                    images.forEach((img, i) => {
                        img.classList.toggle('active', i === index);
                    });
                }
                button.addEventListener('mouseenter', () => {
                    showImage(currentIndex);
                    interval = setInterval(() => {
                        currentIndex = (currentIndex + 1) % images.length;
                        showImage(currentIndex);
                    }, 1000); // change every 1 second
                });
                button.addEventListener('mouseleave', () => {
                    clearInterval(interval);
                    currentIndex = 0;
                    showImage(currentIndex);
                });
            }
        }
    });
    
});
function updateCartCount() {
    const cart = JSON.parse(localStorage.getItem("cart")) || [];
    const countElements = document.querySelectorAll(".cart-count");

    countElements.forEach(el => {
        el.textContent = cart.length;
    });
}

updateCartCount();
