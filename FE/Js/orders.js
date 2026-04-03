// Render orders
function renderOrders(){
  const list=document.getElementById('orders-list');
  let filtered=ORDERS_DATA;
  if(orderFilter!=='all')filtered=ORDERS_DATA.filter(o=>o.status===orderFilter);
  if(!filtered.length){
    list.innerHTML=`<div class="empty-state"><span class="es-emoji">📭</span><p>Không có đơn hàng nào.</p></div>`;return;
  }
  list.innerHTML=filtered.map(o=>`
    <div class="order-card">
      <div class="oc-header">
        <div>
          <div class="oc-id">${o.id}</div>
          <div class="oc-date">${o.date}</div>
        </div>
        <span class="oc-status ${o.status}">${o.statusLabel}</span>
      </div>
      <div class="oc-body">
        <div class="oc-items">${o.items.map(i=>`<div class="oc-item-row"><span>${i.name}</span><span>${fmt(i.price)}</span></div>`).join('')}</div>
        <div class="oc-total"><span class="oc-total-label">Tổng cộng</span><span class="oc-total-val">${fmt(o.total)}</span></div>
      </div>
      <div class="oc-footer">
        <div class="oc-pickup">📍 ${o.pickup}</div>
        ${o.status==='done'?`<button class="oc-reorder" onclick="reorder(${JSON.stringify(o).replace(/"/g,'&quot;')})">🔄 Đặt lại</button>`:''}
      </div>
    </div>`).join('');
}

// Filter orders
function filterOrders(f,btn){
  orderFilter=f;
  document.querySelectorAll('.order-tab').forEach(t=>t.classList.remove('active'));
  btn.classList.add('active');
  renderOrders();
}

// Reorder
function reorder(o){showToast('🛒 Đã thêm lại các hộp vào giỏ!');showPage('shop');}