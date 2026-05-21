/* =========================
   NAVBAR SCROLL EFFECT
========================= */

window.addEventListener("scroll", function(){

  // Select Navbar
  const navbar = document.getElementById("navbar");

  // If page is scrolled more than 50px
  if(window.scrollY > 50){

    // Add class
    navbar.classList.add("scrolled");
  }

  else{

    // Remove class
    navbar.classList.remove("scrolled");
  }

});

/* =========================
   BUTTON CLICK EFFECT
========================= */

const button = document.querySelector(".hero button");

button.addEventListener("click", function(){

  alert("Welcome to the Responsive Landing Page!");

});