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

    slides[slideAktiv].classList.remove("slide");
    slides[slideAktiv].classList.add("slide-active");

    if(dots[slideAktiv]){
        dots[slideAktiv].classList.add("active");
    }
}

//Slide i ardhshem
function slideTjeter(){
    shfaqSlide(slideAktiv + 1);
}

//Slide paraprak
function slideParaprak(){
    shfaqSlide(slideAktiv - 1);
}

//Ndryshimi automatik per 5 sekonda
function filloslider(){
    clearInterval(kohaSlider);
    kohaSlider = setInterval(slideTjeter, 5000);
}

//Butoni next
let butoniNext = document.querySelector(".slider-arrow.next");

if(butoniNext){
    butoniNext.addEventListener("click", function(){
        slideTjeter();
        filloslider();
    });
}

//Butoni prev
let butoniPrev = document.querySelector(".slider-arrow.prev");

if(butoniPrev){
    butoniPrev.addEventListener("click", function(){
        slideParaprak();
        filloslider();
    });
}

//Klikimi ne pikat e slider-it
dots.forEach((dot, index) =>{
    dot.addEventListener("click", function(){
        shfaqSlide(index);
        filloslider();
    });
});

//Fillimi automatik i slider-it
if(slides.length > 1){
    filloslider();
}