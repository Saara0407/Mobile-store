let shporta = JSON.parse(localStorage.getItem("shporta")) || [];

let butonatShportes = document.querySelectorAll(".shtoNeshporte");
let numriShportes = document.getElementById("numriShportes");
let hapShporten = document.getElementById("hapShporten");
let mbulesaShportes = document.getElementById("mbulesaShportes");
let mbyllShporten = document.getElementById("mbyllShporten");
let listaShportes = document.getElementById("listaShportes");
let cmimiTotal = document.getElementById("cmimiTotal");
let njoftimiShportes = document.getElementById("njoftimiShportes");

let kohaNjoftimit;

//Ruajtja e shportes
function ruajShporten(){
    localStorage.setItem("shporta", JSON.stringify(shporta));
}

//Perditesimi i numrit te produkteve
function perditesoNumrinShportes(){
    let numri = 0;

    shporta.forEach(produkti => {
        numri += produkti.sasia;
    });

    if(numriShportes){
        numriShportes.textContent = numri;
    }
}

//Shfaqja e njoftimit
function shfaqNjoftimin(){
    if(!njoftimiShportes){
        return;
    }

    njoftimiShportes.classList.add("shfaq");

    clearTimeout(kohaNjoftimit);

    kohaNjoftimit = setTimeout(function(){
        njoftimiShportes.classList.remove("shfaq");
    }, 5000);
}

//Shtimi i produkteve ne shporte
butonatShportes.forEach(butoni => {
    butoni.addEventListener("click", function(event){
        event.preventDefault();

        let produkti = this.closest(".shop-produkti");

        let emri = produkti.querySelector("h3").textContent;
        let cmimi = produkti.querySelector(".shop-cmimi b").textContent;
        let foto = produkti.querySelector(".shop-foto img").getAttribute("src");

        let cmimiNumerik = Number(cmimi.replace("$", "").replace(",", ""));

        let produktiEkzistues = shporta.find(p => p.emri === emri);

        if(produktiEkzistues){
            produktiEkzistues.sasia++;
        }
        else{
            shporta.push({
                emri: emri,
                cmimi: cmimiNumerik,
                foto: foto,
                sasia: 1
            });
        }

        ruajShporten();
        perditesoNumrinShportes();
        shfaqNjoftimin();
    });
});

//Shfaqja e produkteve ne shporte
function shfaqShporten(){
    if(!listaShportes || !cmimiTotal){
        return;
    }

    listaShportes.innerHTML = "";

    if(shporta.length === 0){
        listaShportes.innerHTML = "<p class='shportaBosh'>Shporta juaj eshte bosh.</p>";
    }

    let total = 0;

    shporta.forEach((produkti, index) => {
        total += produkti.cmimi * produkti.sasia;

        listaShportes.innerHTML +=`
            <div class="produktiShportes">
                <img src="${produkti.foto}" alt="${produkti.emri}">
                
                <div class="infoProdukti">
                    <h3>${produkti.emri}</h3>
                    <p>${produkti.cmimi.toLocaleString("en-US")}$</p>
                    
                    <div class="kontrolletSasise">
                        <button class="ndryshoSasine" data-veprimi="minus" data-index="${index}">-</button>
                        <span>${produkti.sasia}</span>
                        <button class="ndryshoSasine" data-veprimi="plus" data-index="${index}">+</button>
                    </div>
                </div>
                
                <button class="hiqProduktin" data-veprimi="hiq" data-index="${index}">Hiq</button>
            </div>
        `;
    });

    cmimiTotal.textContent = total.toLocaleString("en-US") + "$";
}

//Hapja e shportes
if(hapShporten){
    hapShporten.addEventListener("click", function(){
        shfaqShporten();
        mbulesaShportes.classList.add("shfaqShporten");
    });
}

//Mbyllja e shportes
if(mbyllShporten){
    mbyllShporten.addEventListener("click", function(){
        mbulesaShportes.classList.remove("shfaqShporten");
    });
}

//Mbyllja duke klikuar jashte shportes
if(mbulesaShportes){
    mbulesaShportes.addEventListener("click", function(event){
        if(event.target === mbulesaShportes){
            mbulesaShportes.classList.remove("shfaqShporten");
        }
    });
}

//Ndryshimi i sasise dhe largimi i produkteve
if(listaShportes){
    listaShportes.addEventListener("click", function(event){
        let butoni = event.target.closest("button");
        
        if(!butoni){
            return;
        }

        let index = Number(butoni.dataset.index);
        let veprimi = butoni.dataset.veprimi;

        if(veprimi === "plus"){
            shporta[index].sasia++;
        }
        else if(veprimi === "minus"){
            if(shporta[index].sasia > 1){
                shporta[index].sasia--;
            }
        }
        else if(veprimi === "hiq"){
            shporta.splice(index, 1);
        }

        ruajShporten();
        perditesoNumrinShportes();
        shfaqShporten();
    });
}

perditesoNumrinShportes();