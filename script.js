let menuIcon =document.querySelector('#menu-icon');
let navbar=document.querySelector('.navbar');
menuIcon.onclick=()=>{
  menuIcon.classList.toggle('bx-x')
  navbar.classList.toggle('active')
}






let sections = document.querySelectorAll("section, .portfolio, .contact");
let navLinks = document.querySelectorAll(".navbar a");

window.addEventListener("scroll", () => {
  let current = "";

  sections.forEach((section) => {
    let sectionTop = section.offsetTop - 100; // adjust for header height
    let sectionHeight = section.clientHeight;

    if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
      current = section.getAttribute("id");
    }
  });

  navLinks.forEach((link) => {
    link.classList.remove("active");
    if (link.getAttribute("href") === `#${current}`) {
      link.classList.add("active");
    }
  });

});









window.onscroll=() =>{
    let header=document.querySelector('.header');
header.classList.toggle('sticky',window.scrollY>100);
menuIcon.classList.remove('bx-x');
navbar.classList.remove('active')
}

var swiper = new Swiper(".mySwiper", {
      slidesPerView: 1,
      spaceBetween: 50,
      loop: true,
      grabCursor:true,
      pagination: {
        el: ".swiper-pagination",
        clickable: true,
      },
      navigation: {
        nextEl: ".swiper-button-next",
        prevEl: ".swiper-button-prev",
      },
    });


let darkModeIcon=document.querySelector('#darkMode-icon');
darkModeIcon.onclick=()=>{
  darkModeIcon.classList.toggle('bx-sun');
  document.body.classList.toggle('dark-mode');

};

ScrollReveal({
   reset: true,
   distance:'80px',
   duration:2000,
   delay:'200'
 });
 ScrollReveal().reveal('.home-content,.heading', { origin: 'top' });
ScrollReveal().reveal('.home-img img,.services-container,.portfolio-box,.testimonial-wrapper,.contact form', { origin: 'bottom' });
