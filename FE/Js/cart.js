// Cart state
let cart = {};

// Update cart badge
function updateCartBadge(){
  const total = Object.values(cart).reduce((a,b) => a + b, 0);
  const badge = document.getElementById('cart-badge');
  if(badge){
    badge.textContent = total;
    if(total > 0){
      badge.classList.add('show');
    } else {
      badge.classList.remove('show');
    }
  }
}

// Add to cart
function addToCart(productId, event){
  if(event && event.stopPropagation) event.stopPropagation();
  
  const product = PRODUCTS.find(p => p.id === productId);
  if(!product) return;
  
  // Check stock
  const currentQty = cart[productId] || 0;
  if(currentQty >= product.count){
    showToast(`⚠️ Rất tiếc, "${product.name}" chỉ còn ${product.count} hộp!`);
    return;
  }
  
  // Add to cart
  cart[productId] = currentQty + 1;
  
  // Update UI
  updateCartBadge();
  renderProducts(); // Update product buttons
  renderCart(); // Update cart page if visible
  saveCartToLocalStorage();
  
  // Animation effect
  const btn = document.getElementById(`addbtn-${productId}`);
  if(btn){
    btn.classList.add('added');
    setTimeout(() => btn.classList.remove('added'), 300);
  }
  
  showToast(`🎁 Đã thêm "${product.name}" vào giỏ!`);
}

// Change quantity in cart
function changeQty(productId, delta){
  const currentQty = cart[productId] || 0;
  const newQty = currentQty + delta;
  const product = PRODUCTS.find(p => p.id === productId);
  
  if(newQty <= 0){
    // Remove from cart
    delete cart[productId];
    showToast(`🗑️ Đã xóa "${product?.name || 'sản phẩm'}" khỏi giỏ`);
  } else if(product && newQty > product.count){
    showToast(`⚠️ Không thể thêm quá ${product.count} hộp!`);
    return;
  } else {
    cart[productId] = newQty;
  }
  
  // Update UI
  updateCartBadge();
  renderCart();
  renderProducts();
  saveCartToLocalStorage();
}

// Remove from cart
function removeFromCart(productId){
  const product = PRODUCTS.find(p => p.id === productId);
  if(product){
    showToast(`🗑️ Đã xóa "${product.name}" khỏi giỏ`);
  }
  delete cart[productId];
  
  // Update UI
  updateCartBadge();
  renderCart();
  renderProducts();
  saveCartToLocalStorage();
}

// Clear entire cart
function clearCart(){
  if(Object.keys(cart).length === 0) return;
  
  if(confirm('Bạn có chắc muốn xóa tất cả sản phẩm khỏi giỏ hàng?')){
    cart = {};
    updateCartBadge();
    renderCart();
    renderProducts();
    saveCartToLocalStorage();
    showToast('🛒 Đã xóa toàn bộ giỏ hàng');
  }
}

// Save cart to localStorage
function saveCartToLocalStorage(){
  try {
    localStorage.setItem('cravebox_cart', JSON.stringify(cart));
  } catch(e) {
    console.error('Error saving cart:', e);
  }
}

// Load cart from localStorage
function loadCartFromLocalStorage(){
  try {
    const saved = localStorage.getItem('cravebox_cart');
    if(saved){
      cart = JSON.parse(saved);
      updateCartBadge();
    }
  } catch(e){
    console.error('Error loading cart:', e);
    cart = {};
  }
}

// Calculate cart totals
function calculateCartTotals(){
  let subtotal = 0;
  let savedTotal = 0;
  let itemCount = 0;
  
  Object.keys(cart).forEach(id => {
    const product = PRODUCTS.find(p => p.id == id);
    if(product){
      const qty = cart[id];
      subtotal += product.price * qty;
      savedTotal += (product.original - product.price) * qty;
      itemCount += qty;
    }
  });
  
  return { subtotal, savedTotal, itemCount };
}

// Render cart page
function renderCart(){
  const container = document.getElementById('cart-items-container');
  const summaryPanel = document.getElementById('cart-summary-panel');
  
  if(!container) return;
  
  const cartItems = Object.keys(cart);
  
  // Empty cart
  if(cartItems.length === 0){
    container.innerHTML = `
      <div class="cart-empty">
        <span style="font-size:3rem;display:block;margin-bottom:1rem">🛒</span>
        <div style="font-family:'Fraunces',serif;font-size:1.2rem;font-weight:700;color:var(--brown);margin-bottom:0.5rem">
          Giỏ hàng trống
        </div>
        <p style="font-size:0.875rem;color:var(--brown3);margin-bottom:1.5rem">
          Hãy sang cửa hàng để thêm hộp bánh nhé!
        </p>
        <button class="checkout-btn" style="max-width:200px;margin:0 auto" onclick="showPage('shop')">
          → Xem cửa hàng
        </button>
      </div>
    `;
    if(summaryPanel) summaryPanel.style.display = 'none';
    return;
  }
  
  // Show summary panel
  if(summaryPanel) summaryPanel.style.display = '';
  
  // Build cart items HTML
  let itemsHtml = '<div class="cart-items">';
  
  for(let id of cartItems){
    const product = PRODUCTS.find(p => p.id == id);
    if(!product) continue;
    
    const qty = cart[id];
    const itemTotal = product.price * qty;
    
    itemsHtml += `
      <div class="cart-item" data-id="${id}">
        <div class="ci-image">
          <img src="${product.image}" alt="${product.name}" 
               onerror="this.src='https://via.placeholder.com/60x60?text=${product.emoji}'">
        </div>
        <div class="ci-info">
          <div class="ci-shop">${product.shop}</div>
          <div class="ci-name">${product.name}</div>
          <div class="ci-price">${fmt(product.price)} / hộp</div>
          <div class="ci-stock">Còn: ${product.count} hộp</div>
        </div>
        <div class="ci-qty">
          <button class="qty-btn" onclick="changeQty(${id}, -1)">−</button>
          <span class="qty-num">${qty}</span>
          <button class="qty-btn" onclick="changeQty(${id}, 1)">+</button>
        </div>
        <div class="ci-total">${fmt(itemTotal)}</div>
        <button class="ci-remove" onclick="removeFromCart(${id})" title="Xóa">
          ✕
        </button>
      </div>
    `;
  }
  
  itemsHtml += '</div>';
  
  // Add clear cart button
  itemsHtml += `
    <div style="margin-top: 1rem; text-align: right">
      <button class="clear-cart-btn" onclick="clearCart()">
        🗑️ Xóa tất cả
      </button>
    </div>
  `;
  
  container.innerHTML = itemsHtml;
  
  // Update summary
  const { subtotal, savedTotal, itemCount } = calculateCartTotals();
  
  const subtotalEl = document.getElementById('cs-subtotal');
  const savedEl = document.getElementById('cs-saved');
  const totalEl = document.getElementById('cs-total');
  const savedCountEl = document.getElementById('cs-saved-count');
  
  if(subtotalEl) subtotalEl.textContent = fmt(subtotal);
  if(savedEl) savedEl.textContent = fmt(savedTotal);
  if(totalEl) totalEl.textContent = fmt(subtotal);
  if(savedCountEl) savedCountEl.textContent = itemCount;
}

// Get cart items for checkout
function getCartItemsForCheckout(){
  const items = [];
  Object.keys(cart).forEach(id => {
    const product = PRODUCTS.find(p => p.id == id);
    if(product){
      items.push({
        id: product.id,
        name: product.name,
        price: product.price,
        quantity: cart[id],
        total: product.price * cart[id]
      });
    }
  });
  return items;
}