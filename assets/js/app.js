// Variebale
let mobileMenu = document.getElementById("MobileMenu");
let btnMenu = document.getElementById("btnMenu");

// MenuMobile
btnMenu.addEventListener("click", () => {
  mobileMenu.classList.toggle("max-[900px]:-top-240");
  mobileMenu.classList.toggle("max-[900px]:top-0");
  document.body.classList.toggle("overflow-y-hidden");
  btnMenu.classList.toggle('ri-menu-line')
  btnMenu.classList.toggle('ri-close-line')
});
 
