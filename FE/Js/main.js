// Navigation
function showPage(page){
  document.querySelectorAll('.page').forEach(p=>p.classList.remove('active'));
  document.querySelectorAll('.nav-tab').forEach(t=>t.classList.remove('active'));
  const pageEl = document.getElementById('page-'+page);
  if(pageEl) pageEl.classList.add('active');
  
  const tab=document.getElementById('tab-'+page);
  if(tab) tab.classList.add('active');
  
  window.scrollTo({top:0,behavior:'smooth'});
  
  // Refresh data when switching pages
  if(page==='cart') {
    renderCart();
  }
  if(page==='checkout') {
    renderCheckoutMini();
  }
  if(page==='orders') {
    renderOrders();
  }
  if(page==='shop') {
    renderProducts();
  }
}

// Modal management
function openModal(emoji,title,sub,code,btnText,btnAction){
  const modalEmoji = document.getElementById('modal-emoji');
  const modalTitle = document.getElementById('modal-title');
  const modalSub = document.getElementById('modal-sub');
  const modalCode = document.getElementById('modal-code');
  const modalBtn = document.getElementById('modal-btn');
  
  if(modalEmoji) modalEmoji.textContent=emoji;
  if(modalTitle) modalTitle.textContent=title;
  if(modalSub) modalSub.innerHTML=sub;
  
  if(modalCode){
    if(code){
      modalCode.style.display='inline-block';
      modalCode.textContent=code;
    }else{
      modalCode.style.display='none';
    }
  }
  
  if(modalBtn){
    modalBtn.textContent=btnText;
    modalBtn._action=btnAction;
  }
  
  const modal = document.getElementById('modal');
  if(modal) modal.classList.add('show');
}

function closeModal(){
  const modal = document.getElementById('modal');
  if(modal) modal.classList.remove('show');
  const btn = document.getElementById('modal-btn');
  if(btn && btn._action) btn._action();
}

// Update boxes left count
function updateBoxesLeft(){
  const totalBoxes = PRODUCTS.reduce((sum, p) => sum + (p.count - (cart[p.id] || 0)), 0);
  const boxesLeftEl = document.getElementById('boxes-left');
  if(boxesLeftEl) boxesLeftEl.textContent = totalBoxes;
}

// Initialize event listeners
function initEventListeners(){
  // Modal click outside
  const modal = document.getElementById('modal');
  if(modal){
    modal.addEventListener('click', function(e){
      if(e.target===this) closeModal();
    });
  }
  
  // Handle ESC key
  document.addEventListener('keydown', function(e){
    if(e.key === 'Escape'){
      const modal = document.getElementById('modal');
      if(modal && modal.classList.contains('show')){
        closeModal();
      }
    }
  });
}

// Initialize
function init(){
  loadCartFromLocalStorage();
  renderProducts();
  renderOrders();
  updateBoxesLeft();
  initEventListeners();
  
  // Check URL hash for initial page
  const hash = window.location.hash.slice(1);
  if(hash && ['shop','cart','checkout','orders','partner'].includes(hash)){
    showPage(hash);
  }
  
  // Update boxes left every 30 seconds
  setInterval(updateBoxesLeft, 30000);
}

// Run when DOM is ready
if(document.readyState === 'loading'){
  document.addEventListener('DOMContentLoaded', init);
}else{
  init();
}