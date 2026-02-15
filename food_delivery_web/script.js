// ================= FOOD DATA =================
const foodData = [
    { id: 1, name: "Margherita Pizza", price: 250, category: "pizza", image: "img/food/p1.jpg", description: "Classic pizza with tomato sauce, mozzarella, and basil" },
    { id: 2, name: "Pepperoni Pizza", price: 300, category: "pizza", image: "img/category/pizza.jpg", description: "Pizza topped with pepperoni and mozzarella cheese" },
    { id: 3, name: "Cheeseburger", price: 400, category: "burger", image: "img/food/b1.jpg", description: "Juicy beef burger with cheese, lettuce, and tomato" },
    { id: 4, name: "Chicken Burger", price: 350, category: "burger", image: "img/category/burger.jpg", description: "Grilled chicken breast with special sauce" },
    { id: 5, name: "Club Sandwich", price: 300, category: "sandwich", image: "img/food/s1.jpg", description: "Triple-decker sandwich with turkey, bacon, and vegetables" },
    { id: 6, name: "Veggie Sandwich", price: 300, category: "sandwich", image: "img/category/sandwich.jpg", description: "Fresh vegetables with hummus and sprouts" }
];

let cart = [];

// ================= DOM LOAD =================
document.addEventListener('DOMContentLoaded', function() {

    loadCartFromLocalStorage();
    updateCartUI();

    // Home Page
    if (document.getElementById('featuredFoods')) {
        displayFeaturedFoods();
    }

    // Menu Page
    if (document.getElementById('menuFoods')) {
        displayMenuFoods();
        setupFilterButtons();
    }

    // Cart Open
    const cartLink = document.getElementById('cartLink');
    if (cartLink) {
        cartLink.addEventListener('click', function(e) {
            e.preventDefault();
            openCart();
        });
    }

    const closeCart = document.getElementById('closeCart');
    if (closeCart) closeCart.addEventListener('click', closeCartModal);

    const checkoutBtn = document.getElementById('checkoutBtn');
    if (checkoutBtn) checkoutBtn.addEventListener('click', checkout);
});

// ================= HOME FEATURED =================
function displayFeaturedFoods() {
    const featuredFoods = document.getElementById('featuredFoods');
    if (!featuredFoods) return;

    featuredFoods.innerHTML = '';

    foodData.slice(0, 3).forEach(food => {
        featuredFoods.innerHTML += `
            <div class="food-card">
                <img src="${food.image}" alt="${food.name}">
                <div class="food-info">
                    <h3>${food.name}</h3>
                    <p>${food.description}</p>
                    <span class="price">₹${food.price.toFixed(2)}</span>
                    <button onclick="addToCart(${food.id})">Add to Cart</button>
                </div>
            </div>
        `;
    });
}

// ================= MENU PAGE =================
function displayMenuFoods(category = 'all') {
    const menuFoods = document.getElementById('menuFoods');
    if (!menuFoods) return;

    menuFoods.innerHTML = '';

    const filteredFoods = category === 'all'
        ? foodData
        : foodData.filter(food => food.category === category);

    filteredFoods.forEach(food => {
        menuFoods.innerHTML += `
            <div class="food-card">
                <img src="${food.image}" alt="${food.name}">
                <div class="food-info">
                    <h3>${food.name}</h3>
                    <p>${food.description}</p>
                    <span class="price">₹${food.price.toFixed(2)}</span>
                    <button onclick="addToCart(${food.id})">Add to Cart</button>
                </div>
            </div>
        `;
    });
}

// ================= FILTER =================
function setupFilterButtons() {
    const buttons = document.querySelectorAll('.filter-btn');

    buttons.forEach(button => {
        button.addEventListener('click', function() {
            buttons.forEach(btn => btn.classList.remove('active'));
            this.classList.add('active');

            const category = this.getAttribute('data-category');
            displayMenuFoods(category);
        });
    });
}

// ================= CART =================
function addToCart(id) {
    const food = foodData.find(item => item.id === id);
    if (!food) return;

    const existing = cart.find(item => item.id === id);

    if (existing) {
        existing.quantity++;
    } else {
        cart.push({ ...food, quantity: 1 });
    }

    saveCartToLocalStorage();
    updateCartUI();
    alert(`${food.name} added to cart!`);
}

function updateCartUI() {
    const cartCount = document.querySelector('.cart-count');
    const cartItems = document.getElementById('cartItems');
    const cartTotal = document.getElementById('cartTotal');

    if (cartCount) {
        cartCount.textContent = cart.reduce((sum, item) => sum + item.quantity, 0);
    }

    if (!cartItems || !cartTotal) return;

    if (cart.length === 0) {
        cartItems.innerHTML = '<p class="empty-cart-message">Your cart is empty</p>';
        cartTotal.textContent = '0.00';
        return;
    }

    let total = 0;
    cartItems.innerHTML = '';

    cart.forEach(item => {
        const itemTotal = item.price * item.quantity;
        total += itemTotal;

        cartItems.innerHTML += `
            <div class="cart-item">
                <h4>${item.name}</h4>
                <p>₹${item.price.toFixed(2)} x ${item.quantity}</p>
                <p>₹${itemTotal.toFixed(2)}</p>
            </div>
        `;
    });

    cartTotal.textContent = total.toFixed(2);
}

// ================= CHECKOUT =================
function checkout() {
    if (cart.length === 0) {
        alert('Your cart is empty!');
        return;
    }

    generateBillView();
}

// ================= BILL VIEW =================
function generateBillView() {

    let total = 0;

    let billHTML = `
        <div class="bill-modal">
            <div class="bill-content">
                <h2>Order Bill</h2>
                <hr>
    `;

    cart.forEach(item => {
        const itemTotal = item.price * item.quantity;
        total += itemTotal;

        billHTML += `
            <p>
                ${item.name}<br>
                ₹${item.price.toFixed(2)} x ${item.quantity}
                = ₹${itemTotal.toFixed(2)}
            </p>
            <hr>
        `;
    });

    billHTML += `
                <h3>Total Amount: ₹${total.toFixed(2)}</h3>
                <button onclick="closeBill()">Close</button>
            </div>
        </div>
    `;

    document.body.insertAdjacentHTML("beforeend", billHTML);

    cart = [];
    saveCartToLocalStorage();
    updateCartUI();
    closeCartModal();
}

function closeBill() {
    const bill = document.querySelector('.bill-modal');
    if (bill) bill.remove();
}

// ================= MODAL =================
function openCart() {
    const modal = document.getElementById('cartModal');
    if (modal) modal.style.display = 'flex';
}

function closeCartModal() {
    const modal = document.getElementById('cartModal');
    if (modal) modal.style.display = 'none';
}

// ================= STORAGE =================
function saveCartToLocalStorage() {
    localStorage.setItem('cart', JSON.stringify(cart));
}

function loadCartFromLocalStorage() {
    const saved = localStorage.getItem('cart');
    if (saved) cart = JSON.parse(saved);
}
