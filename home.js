document.addEventListener("DOMContentLoaded", () => {
    const strtBtn = document.getElementById('startcalculate');
strtBtn.addEventListener('click', () => {
    window.location.href = "Calculate.html"});
});



let currentSlide = 0;
const slides = document.querySelectorAll(".slide");

function showNextSlide() {
  slides[currentSlide].classList.remove("active");
  currentSlide = (currentSlide + 1) % slides.length;
  slides[currentSlide].classList.add("active");
}

setInterval(showNextSlide, 4000); 
