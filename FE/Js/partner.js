// Submit partner application
function submitPartner(){
  const name=document.getElementById('pf-name').value.trim();
  const phone=document.getElementById('pf-phone').value.trim();
  const address=document.getElementById('pf-address').value.trim();
  const contact=document.getElementById('pf-contact').value.trim();
  const email=document.getElementById('pf-email').value.trim();
  if(!name||!phone||!address||!contact||!email){showToast('⚠️ Vui lòng điền đầy đủ thông tin bắt buộc!');return;}
  openModal('🤝','Đăng ký thành công!',
    `Chúng tôi đã nhận được đơn đăng ký của <strong>${name}</strong>.<br>Đội ngũ CraveBox sẽ liên hệ trong 1–2 ngày làm việc.`,
    null,'Đóng',()=>{});
}