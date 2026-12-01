function enterSite(){
  document.getElementById('intro').classList.add('hide');
  document.body.style.overflow = '';
}
document.body.style.overflow = 'hidden';
setTimeout(()=>{ if(!document.getElementById('intro').classList.contains('hide')) enterSite(); }, 6000);