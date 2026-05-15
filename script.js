const navbar = document.querySelector(".navbar");

window.addEventListener("scroll", () => {

  if(window.scrollY > 50){
    navbar.classList.add("scrolled");
  }

  else{
    navbar.classList.remove("scrolled");
  }

});

/* SCROLL REVEAL */

const sections = document.querySelectorAll(".section");

window.addEventListener("scroll", revealSections);

function revealSections(){

  sections.forEach(section => {

    const sectionTop = section.getBoundingClientRect().top;

    const triggerPoint = window.innerHeight - 150;

    if(sectionTop < triggerPoint){
      section.classList.add("show");
    }

  });

}

revealSections();

/* MOBILE MENU */

const menuToggle = document.querySelector(".menu-toggle");

const navLinks = document.querySelector(".nav-links");

menuToggle.addEventListener("click", () => {

  navLinks.classList.toggle("active");

});