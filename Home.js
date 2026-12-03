let slides = document.querySelectorAll(".sectionSlider > .slide, .sectionSlider > .slide-active");
let dots = document.querySelectorAll(".slider-dots .dot");

let slideAktiv = 0;
let kohaSlider;

// Nderrimi i fotos (bg)
function shfaqSlide(index){
    if(slides.length === 0){
        return;
    }

    slides[slideAktiv].classList.remove("slide-active");
    slides[slideAktiv].classList.add("slide");

    dots.forEach(dot => {
        dot.classList.remove("active");
    });

    slideAktiv = (index + slides.length) % slides.length;
}