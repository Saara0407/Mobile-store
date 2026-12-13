const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", function(event){
    event.preventDefault();

    const emri = document.getElementById("emri").value;
    const message = document.getElementById("formMessage");

    message.style.color = "green";
    message.textContent = "Faleminderit " + emri + "! Mesazhi juaj u dergua me sukses.";

    contactForm.reset();
});