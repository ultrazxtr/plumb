let cart = [];
let services = [
    {
        id: 1,
        title: "Leak Repair",
        desc: "Fast fixes for pipes and faucets.",
        price: 89,
        img: "https://picsum.photos/id/201/400/300"
    },
    {
        id: 2,
        title: "Drain Cleaning",
        desc: "Clear clogs professionally.",
        price: 129,
        img: "https://picsum.photos/id/106/400/300"
    },
    {
        id: 3,
        title: "Fixture Installation",
        desc: "Sinks, toilets, showers.",
        price: 199,
        img: "https://picsum.photos/id/133/400/300"
    }
];

let blogPosts = [
    {
        id: 1,
        title: "How to Prevent Pipe Freezing This Winter",
        content: "Tips and tricks from our experts...",
        img: "https://picsum.photos/id/1018/800/400",
        comments: []
    }
];

// Render services on home
function renderServicesPreview() {
    const grid = document.querySelector('.service-grid');
    if (!grid) return;
    grid.innerHTML = '';
    services.forEach(service => {
        const card = document.createElement('div');
        card.className = 'service-card';
        card.innerHTML = `
            <img src="${service.img}" alt="${service.title}">
            <div class="content">
                <h3>${service.title}</h3>
                <p>${service.desc}</p>
                <p><strong>$${service.price}</strong></p>
                <button onclick="addToCart(${service.id})">Add to Cart</button>
            </div>
        `;
        grid.appendChild(card);
    });
}

// Cart functions
function addToCart(id) {
    const service = services.find(s => s.id === id);
    if (service) {
        cart.push(service);
        updateCartCount();
        alert(`${service.title} added to cart!`);
    }
}

function updateCartCount() {
    const countEl = document.getElementById('cart-count');
    if (countEl) countEl.textContent = cart.length;
}

function toggleCart() {
    const modal = document.getElementById('cart-modal');
    const itemsDiv = document.getElementById('cart-items');
    modal.style.display = modal.style.display === 'flex' ? 'none' : 'flex';
    itemsDiv.innerHTML = '';
    if (cart.length === 0) {
        itemsDiv.innerHTML = '<p>Your cart is empty.</p>';
        return;
    }
    cart.forEach((item, index) => {
        const div = document.createElement('div');
        div.innerHTML = `
            ${item.title} - $${item.price}
            <button onclick="removeFromCart(${index})">Remove</button>
        `;
        itemsDiv.appendChild(div);
    });
}

function removeFromCart(index) {
    cart.splice(index, 1);
    updateCartCount();
    toggleCart(); // Refresh
    toggleCart(); // Reopen
}

function checkout() {
    if (cart.length > 0) {
        alert('Thank you for your purchase! Total: $' + cart.reduce((sum, item) => sum + item.price, 0));
        cart = [];
        updateCartCount();
        toggleCart();
    }
}

// Booking form
document.addEventListener('DOMContentLoaded', () => {
    renderServicesPreview();
    updateCartCount();

    const bookForm = document.getElementById('quick-book-form');
    if (bookForm) {
        bookForm.addEventListener('submit', (e) => {
            e.preventDefault();
            alert('Booking request received! We will contact you shortly.');
            bookForm.reset();
        });
    }
});