
const container = document.getElementById('product-container');
const searchInput = document.getElementById('searchInput');
const categoryFilter = document.getElementById('categoryFilter');
const cartCount = document.getElementById('cartCount');
const wishlistCount = document.getElementById('wishlistCount');


// Function to render products
function renderProducts(data) {
    container.innerHTML = '';
    data.forEach(product => {
        const card = document.createElement('div');
        card.className = 'product-card';
        card.innerHTML = `
            <div class="image-wrapper">
                <img src="${product.image}" alt="${product.name}">
                <span class="wishlist-icon" onclick="toggleWishlist(${product.id},this)">♡</span>
            </div>
            <div class="product-name">${product.name}</div>
            <div class="rating-row">
                <span class="rating-badge">${product.rating} ★</span>
            </div>
            <div class="price-row">$${product.price}</div>
            <button class="add-btn" onclick="addToCart(${product.id})">Add to Cart</button>
        `;

        container.appendChild(card);
    });
}

// Filter Logic
function filterProducts() {
    const searchTerm = searchInput.value.toLowerCase();
    const selectedCategory = categoryFilter.value;

    const filtered = products.filter(p => {
        const matchesSearch = p.name.toLowerCase().includes(searchTerm);
        const matchesCategory = selectedCategory === 'All' || p.category === selectedCategory;
        return matchesSearch && matchesCategory;
    });

    renderProducts(filtered);
}

// Cart Logic
let cart = [];
function addToCart(productId) {
    cart.push(products.find(product => product.id === productId));
    cartCount.innerText = cart.length;
    console.log(cart);
}

// Wishlist Logic
let wishlist = [];
function toggleWishlist(productId, iconElement) {
    const index = wishlist.findIndex(item => item.id === productId);
    if (index === -1) {
        wishlist.push(products.find(product => product.id === productId));
        iconElement.classList.add("active");
        iconElement.innerText = "♥";
    } else {
        wishlist.splice(index, 1);
        iconElement.classList.remove("active");
        iconElement.innerText = "♡";
    }
    wishlistCount.innerText = wishlist.length;
    console.log(wishlist);
}

// Event Listeners
searchInput.addEventListener('input', filterProducts);
categoryFilter.addEventListener('change', filterProducts);



// Initial Load
fetch('../data/products.json')
    .then(response => response.json())
    .then(data => {
        window.products = data; // Make products globally accessible
        renderProducts(products);
    })
    .catch(error => console.error('Error loading products:', error));