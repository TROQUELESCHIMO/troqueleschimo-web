// --------------------------------------------------
// Troqueles Chimo — Minimal JS (smooth UI + toast)
// --------------------------------------------------

// Update year
document.getElementById('year').textContent = new Date().getFullYear();

// Show toast on fake form submit
window.showToast = function(){
  const toastEl = document.getElementById('liveToast');
  const toast = new bootstrap.Toast(toastEl, { delay: 3000 });
  toast.show();
};

// Shrink navbar on scroll
const topNav = document.getElementById('topNav');
function handleNavShrink(){
  if(window.scrollY > 10){
    topNav.classList.add('shadow');
  } else {
    topNav.classList.remove('shadow');
  }
}
window.addEventListener('scroll', handleNavShrink);
handleNavShrink();
