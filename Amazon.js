// // script.js

// // ========== 1. Search Bar Live Filter (Mock Simulation) ==========
// const searchInput = document.querySelector('.search-input');
// searchInput.addEventListener('input', () => {
//     const query = searchInput.value.toLowerCase();
//     const boxes = document.querySelectorAll('.box');

//     boxes.forEach(box => {
//         const title = box.querySelector('h2')?.innerText.toLowerCase();
//         if (title && title.includes(query)) {
//             box.style.display = 'block';
//         } else {
//             box.style.display = 'none';
//         }
//     });
// });

// // ========== 2. Cart Functionality ==========
// let cartCount = 0;
// const cartDisplay = document.querySelector('.nav-cart');
// const shopBoxes = document.querySelectorAll('.box');

// // Add "Add to Cart" buttons dynamically
// shopBoxes.forEach((box, index) => {
//     const btn = document.createElement('button');
//     btn.innerText = "Add to Cart";
//     btn.style.marginTop = "10px";
//     btn.style.padding = "8px 12px";
//     btn.style.background = "#febd68";
//     btn.style.border = "none";
//     btn.style.cursor = "pointer";

//     btn.addEventListener('click', () => {
//         cartCount++;
//         updateCart();
//         saveCartToLocal();
//     });

//     box.querySelector('.box-content').appendChild(btn);
// });

// function updateCart() {
//     const icon = cartDisplay.querySelector('i');
//     icon.style.position = "relative";

//     let badge = document.getElementById('cart-badge');
//     if (!badge) {
//         badge = document.createElement('span');
//         badge.id = 'cart-badge';
//         badge.style.position = 'absolute';
//         badge.style.top = '0';
//         badge.style.right = '-10px';
//         badge.style.background = 'red';
//         badge.style.color = 'white';
//         badge.style.fontSize = '12px';
//         badge.style.borderRadius = '50%';
//         badge.style.padding = '2px 6px';
//         icon.appendChild(badge);
//     }
//     badge.innerText = cartCount;
// }

// function saveCartToLocal() {
//     localStorage.setItem('cartCount', cartCount);
// }

// function loadCartFromLocal() {
//     const storedCount = localStorage.getItem('cartCount');
//     if (storedCount) {
//         cartCount = parseInt(storedCount);
//         updateCart();
//     }
// }

// // Load cart data on page load
// window.addEventListener('load', () => {
//     loadCartFromLocal();
//     updateFooterYear();
// });

// // ========== 3. Auto Update Footer Year ==========
// function updateFooterYear() {
//     const footer = document.querySelector('.copyright');
//     const year = new Date().getFullYear();
//     footer.innerHTML = `&copy; ${year} Amazon Clone. All rights reserved.`;
// }

