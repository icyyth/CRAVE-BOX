// Get filtered and sorted products
function getFilteredSorted(){
  let list=[...PRODUCTS];
  if(currentFilter!=='all')list=list.filter(p=>p.tag===currentFilter);
  if(currentSort==='price-asc')list.sort((a,b)=>a.price-b.price);
  else if(currentSort==='price-desc')list.sort((a,b)=>b.price-a.price);
  else if(currentSort==='discount')list.sort((a,b)=>(b.original-b.price)-(a.original-a.price));
  return list;
}

// Render products with images and cart info
function renderProducts(){
  const grid=document.getElementById('product-grid');
  if(!grid) return;
  
  const list=getFilteredSorted();
  if(!list.length){
    grid.innerHTML='<div class="empty-state"><span class="es-emoji">😔</span><p>Không có hộp nào phù hợp.<br>Thử bộ lọc khác nhé!</p></div>';
    return;
  }
  
  grid.innerHTML=list.map(p=>{
    const inCartQty = cart[p.id] || 0;
    const remaining = p.count - inCartQty;
    const isOutOfStock = remaining <= 0;
    
    let badge = '';
    if(isOutOfStock){
      badge = `<span class="pc-badge" style="background:var(--brown3)">Hết hàng</span>`;
    } else if(p.count <= 3){
      badge = `<span class="pc-badge">Sắp hết!</span>`;
    } else if(p.count >= 10){
      badge = `<span class="pc-badge green">Còn nhiều</span>`;
    } else {
      badge = `<span class="pc-badge amber">${remaining} hộp</span>`;
    }
    
    const addButtonClass = `add-btn ${inCartQty > 0 ? 'added' : ''} ${isOutOfStock ? 'disabled' : ''}`;
    const addButtonContent = inCartQty > 0 ? `✓ ${inCartQty}` : '+';
    const addButtonDisabled = isOutOfStock ? 'disabled' : '';
    
    return `<div class="product-card" data-id="${p.id}">
      <div class="pc-image">
        <img src="${p.image}" alt="${p.name}" loading="lazy" 
             onerror="this.src='https://via.placeholder.com/300x200?text=${p.emoji}'">
        ${badge}
        <div class="pc-emoji-overlay">${p.emoji}</div>
      </div>
      <div class="pc-body">
        <div class="pc-shop">${p.shop}</div>
        <div class="pc-name">${p.name}</div>
        <div class="pc-items">${p.items.map(i=>`<span class="pc-item">${i}</span>`).join('')}</div>
        <div class="pc-footer">
          <div class="pc-price">
            <span class="pc-new">${fmt(p.price)}</span>
            <span class="pc-old">${fmt(p.original)}</span>
          </div>
          <button class="${addButtonClass}" 
                  id="addbtn-${p.id}" 
                  onclick="addToCart(${p.id}, event)"
                  ${addButtonDisabled}>
            ${addButtonContent}
          </button>
        </div>
        ${inCartQty > 0 ? `<div class="pc-cart-info">✓ Đã thêm ${inCartQty} hộp vào giỏ</div>` : ''}
      </div>
    </div>`;
  }).join('');
}

// Filter products
function filterProducts(tag,btn){
  currentFilter=tag;
  document.querySelectorAll('.filter-btn').forEach(b=>b.classList.remove('active'));
  if(btn) btn.classList.add('active');
  renderProducts();
}

// Sort products
function sortProducts(val){
  currentSort=val;
  renderProducts();
}