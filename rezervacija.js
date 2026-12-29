const forma = document.querySelector("#forma-rezervacija");
const izborTreninga = document.querySelector("#trening");
const potvrda = document.querySelector("#potvrda");

treninzi.forEach((t) => {
    izborTreninga.innerHTML += `<option value ="${t.id}" >${t.naziv}</option>`;
    
});

forma.addEventListener("submit", (e) => {

    e.preventDefault();
    console.log("Rezervisi - klik");

})

function prikaziGresku(polje,poruka)
{

polje.nextElementSibling.textContent = poruka;

if(poruka === "")
{

polje.classlist.remove("greska");

}
else {

    polje.classlist.add("greska");
}

}


