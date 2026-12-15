"use strict";
const zaznamy = [];
let dalsiPoradi = 1;
function vypocitejPrumer(prvniCislo, druheCislo, tretiCislo) {
    return (prvniCislo + druheCislo + tretiCislo) / 3;
}
const formular = document.querySelector("#prumer-form");
const prvniCisloInput = document.querySelector("#prvni-cislo");
const druheCisloInput = document.querySelector("#druhe-cislo");
const tretiCisloInput = document.querySelector("#treti-cislo");
const razeniInput = document.querySelector("#razeni");
const radky = document.querySelector("#radky");
const tabulka = document.querySelector("#tabulka");
const prazdne = document.querySelector("#prazdne");
const pocet = document.querySelector("#pocet");
const stav = document.querySelector("#stav");
const vymazat = document.querySelector("#vymazat");
if (!formular || !prvniCisloInput || !druheCisloInput || !tretiCisloInput ||
    !razeniInput || !radky || !tabulka || !prazdne || !pocet || !stav || !vymazat) {
    throw new Error("V HTML chybí některý požadovaný prvek.");
}
function seradZaznamy() {
    const razeni = razeniInput.value;
    if (razeni === "nejvyssi-prumer") {
        zaznamy.sort((a, b) => b.prumer - a.prumer);
    }
    else if (razeni === "nejnizsi-prumer") {
        zaznamy.sort((a, b) => a.prumer - b.prumer);
    }
    else if (razeni === "posledni") {
        zaznamy.sort((a, b) => b.poradi - a.poradi);
    }
}
function vykresliTabulku() {
    seradZaznamy();
    radky.replaceChildren();
    zaznamy.forEach((zaznam) => {
        const tr = document.createElement("tr");
        const hodnoty = [
            String(zaznam.poradi + "."),
            zaznam.prvniCislo.toLocaleString("cs-CZ"),
            zaznam.druheCislo.toLocaleString("cs-CZ"),
            zaznam.tretiCislo.toLocaleString("cs-CZ"),
            zaznam.prumer.toFixed(1).replace(".", ","),
        ];
        hodnoty.forEach((hodnota) => {
            const td = document.createElement("td");
            td.textContent = hodnota;
            tr.appendChild(td);
        });
        radky.appendChild(tr);
    });
    const n = zaznamy.length;
    pocet.textContent = `${n} ${n === 1 ? "záznam" : n >= 2 && n <= 4 ? "záznamy" : "záznamů"}`;
    if (n === 0) {
        tabulka.hidden = true;
        prazdne.hidden = false;
    }
    else {
        tabulka.hidden = false;
        prazdne.hidden = true;
    }
}
formular.addEventListener("submit", (udalost) => {
    udalost.preventDefault();
    const prvniCislo = prvniCisloInput.valueAsNumber;
    const druheCislo = druheCisloInput.valueAsNumber;
    const tretiCislo = tretiCisloInput.valueAsNumber;
    if (!formular.checkValidity() || !Number.isFinite(prvniCislo) || !Number.isFinite(druheCislo) || !Number.isFinite(tretiCislo)) {
        stav.textContent = "Zadejte všechna tři čísla pro výpočet průměru.";
        return;
    }
    const zaznam = {
        prvniCislo,
        druheCislo,
        tretiCislo,
        prumer: vypocitejPrumer(prvniCislo, druheCislo, tretiCislo),
        poradi: dalsiPoradi++
    };
    zaznamy.push(zaznam);
    vykresliTabulku();
    stav.textContent = `Průměr je ${zaznam.prumer.toFixed(2).replace(".", ",")}.`;
    formular.reset();
});
razeniInput.addEventListener("change", () => {
    vykresliTabulku();
});
vymazat.addEventListener("click", () => {
    zaznamy.length = 0;
    dalsiPoradi = 1;
    vykresliTabulku();
    stav.textContent = "Všechny záznamy byly vymazány.";
});
