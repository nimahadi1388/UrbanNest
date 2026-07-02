// Varible
let mobileMenu = document.getElementById("MobileMenu");
let btnMenu = document.getElementById("btnMenu");
let btnLogin = document.getElementById('LoginBtn')
let btnSignIn = document.getElementById('SignInBtn')
let SignInForm = document.getElementById('SignInForm')
let LoginForm = document.getElementById('LoginForm')

btnLogin.addEventListener('click',()=>{
  LoginForm.classList.toggle('hidden')
  SignInForm.classList.toggle('hidden')
})
btnSignIn.addEventListener('click',()=>{
  SignInForm.classList.toggle('hidden')
  LoginForm.classList.toggle('hidden')
})
btnMenu.addEventListener("click", () => {
  mobileMenu.classList.toggle("max-[900px]:-top-240");
  mobileMenu.classList.toggle("max-[900px]:top-0");
  document.body.classList.toggle("overflow-y-hidden");
  btnMenu.classList.toggle("ri-menu-line");
  btnMenu.classList.toggle("ri-close-line");
});
