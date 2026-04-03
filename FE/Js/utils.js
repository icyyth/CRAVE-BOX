// Global state
let cart = {};
let currentFilter = 'all';
let currentSort = 'default';
let orderFilter = 'all';

// Format currency
const fmt = n => n.toLocaleString('vi-VN') + '₫';

// Show toast notification
function showToast(msg){
  const t=document.getElementById('toast');
  t.textContent=msg;t.classList.add('show');
  setTimeout(()=>t.classList.remove('show'),2200);
}