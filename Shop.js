//Kerkimi dhe filtrimi i produkteve

let produktet = document.querySelectorAll(".shop-produkti");
let butonatFiltrues = document.querySelectorAll(".filtri");
let fushaKerkuese = document.getElementById("kerkoProduktin");
let mesazhi = document.getElementById("mesazhiShop");

let kategoriaAktive = "te-gjitha";

//Funksioni per filtrimin dhe kerkimin
function filtroProduktet(){
    let kerkimi = fushaKerkuese.value.toLowerCase();
    let numriProdukteve = 0;

    produktet.forEach(produkti => {
        let kategoria = produkti.dataset.kategoria;
        let teksti = produkti.textContent.toLowerCase();

        let perputhjaKategorise = kategoriaAktive == "te-gjitha" || kategoria === kategoriaAktive;

        let perputhjaKerkimit = teksti.includes(kerkimi);

        if(perputhjaKategorise && perputhjaKerkimit){
            produkti.style.display = "";
            numriProdukteve++;
        }
        else{
            produkti.style.display = "none";
        }
    });

    //Shfaqja ose fshehja e mesazhit
    if(numriProdukteve === 0){
        mesazhi.style.display = "block";
    }
    else{
        mesazhi.style.display = "none";
    }
}

//Klikimi ne butonat e kategorise
butonatFiltrues.forEach(butoni => {
    butoni.addEventListener("click", function(){

        //Heqja e klases aktive nga butonat e tjere
        butonatFiltrues.forEach(b => {
            b.classList.remove("aktiv");
        });

        //Aktivizimi i butonit te zgjedhur
        this.classList.add("aktiv");

        //Marrja e kategorise se zgjedhur
        kategoriaAktive = this.dataset.kategoria;

        //Filtrimi i produkteve
        filtroProduktet();
    });
});

//Kerkimi gjate shkrimit
fushaKerkuese.addEventListener("input", function(){
    filtroProduktet();
});

//Kontrollimi fillestar i produkteve
filtroProduktet();