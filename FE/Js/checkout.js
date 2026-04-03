// Select payment method
function selectPay(el){
  document.querySelectorAll('.pay-option').forEach(o=>o.classList.remove('selected'));
  el.classList.add('selected');
}

// Render checkout mini summary
function renderCheckoutMini(){
  const ids=Object.keys(cart);
  const container=document.getElementById('cms-items');
  let total=0;
  container.innerHTML=ids.map(id=>{
    const p=PRODUCTS.find(x=>x.id==id);
    const qty=cart[id];total+=p.price*qty;
    return`<div class="cms-item"><span class="cms-item-name">${p.name} ×${qty}</span><span class="cms-item-price">${fmt(p.price*qty)}</span></div>`;
  }).join('');
  document.getElementById('cms-total').textContent=fmt(total);
}

// Place order
function placeOrder(){
  const name=document.getElementById('cf-name').value.trim();
  const phone=document.getElementById('cf-phone').value.trim();
  const store=document.getElementById('cf-store').value;
  const time=document.getElementById('cf-time').value;
  if(!name||!phone||!store||!time){showToast('⚠️ Vui lòng điền đầy đủ thông tin bắt buộc!');return;}
  const code='CB-'+String(Date.now()).slice(-6);
  cart={};updateCartBadge();
  openModal('🎉','Đặt hàng thành công!',
    `Đơn hàng của <strong>${name}</strong> đã được xác nhận.<br>Đến lấy tại <strong>${store}</strong> lúc <strong>${time}</strong>.`,
    code,'Xem đơn hàng',()=>showPage('orders'));
}