type Razeni = "nejvyssi-prumer" | "nejnizsi-prumer" | "posledni";

interface ZaznamPrumeru {
  prvniCislo: number;
  druheCislo: number;
  tretiCislo: number;
  prumer: number;
  poradi: number;
}
const zaznamy: ZaznamPrumeru[] = [];
let dalsiPoradi = 1;
function vypocitejPrumer(prvniCislo: number, druheCislo: number, tretiCislo: number): number {
  return (prvniCislo + druheCislo + tretiCislo) / 3;
}

const formular = document.querySelector("#prumer-form") as HTMLFormElement;
const prvniCisloInput = document.querySelector("#prvni-cislo") as HTMLInputElement;
const druheCisloInput = document.querySelector("#druhe-cislo") as HTMLInputElement;
const tretiCisloInput = document.querySelector("#treti-cislo") as HTMLInputElement;
const razeniInput = document.querySelector("#razeni") as HTMLSelectElement;
const radky = document.querySelector("#radky") as HTMLTableSectionElement;
const tabulka = document.querySelector("#tabulka") as HTMLTableElement;
const prazdne = document.querySelector("#prazdne") as HTMLParagraphElement;
const pocet = document.querySelector("#pocet") as HTMLParagraphElement;
const stav = document.querySelector("#stav") as HTMLParagraphElement;
const vymazat = document.querySelector("#vymazat") as HTMLButtonElement;

if (!formular || !prvniCisloInput || !druheCisloInput || !tretiCisloInput ||
  !razeniInput || !radky || !tabulka || !prazdne || !pocet || !stav || !vymazat) {
  throw new Error("V HTML chybí některý požadovaný prvek.");
}

function seradZaznamy(): void {
  const razeni = razeniInput.value as Razeni;
  if (razeni === "nejvyssi-prumer") {
    zaznamy.sort((a, b) => b.prumer - a.prumer);
  } else if (razeni === "nejnizsi-prumer") {
    zaznamy.sort((a, b) => a.prumer - b.prumer);
  } else if (razeni === "posledni") {
    zaznamy.sort((a, b) => b.poradi - a.poradi);
  }
}
function vykresliTabulku(): void {
  seradZaznamy();
  radky.replaceChildren();

  zaznamy.forEach((zaznam: ZaznamPrumeru) => {
    const tr = document.createElement("tr");
    const hodnoty: string[] = [
      String(zaznam.poradi + "."),
      zaznam.prvniCislo.toLocaleString("cs-CZ"),
      zaznam.druheCislo.toLocaleString("cs-CZ"),
      zaznam.tretiCislo.toLocaleString("cs-CZ"),
      zaznam.prumer.toFixed(1).replace(".", ","),
    ];

    hodnoty.forEach((hodnota: string) => {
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
  } else {
    tabulka.hidden = false;
    prazdne.hidden = true;
  }
}

formular.addEventListener("submit", (udalost: SubmitEvent): void => {
  udalost.preventDefault();
  const prvniCislo = prvniCisloInput.valueAsNumber;
  const druheCislo = druheCisloInput.valueAsNumber;
  const tretiCislo = tretiCisloInput.valueAsNumber;

  if (!formular.checkValidity() || !Number.isFinite(prvniCislo) || !Number.isFinite(druheCislo) || !Number.isFinite(tretiCislo)) {
    stav.textContent = "Zadejte všechna tři čísla pro výpočet průměru.";
    return;
  }

  const zaznam: ZaznamPrumeru = {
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

razeniInput.addEventListener("change", (): void => {
  vykresliTabulku();
});

vymazat.addEventListener("click", (): void => {
  zaznamy.length = 0;
  dalsiPoradi = 1;
  vykresliTabulku();
  stav.textContent = "Všechny záznamy byly vymazány.";
});