// render.js → el, createCard, renderPlants, puis un main.js minimal avec init() qui charge, stocke et affiche. Vous voyez alors les cartes et le badge « Stock critique », avec l'empty state.
import { critiQ } from "./state.js"

const field = ["name", "scientificName", "category", "exposition", "watering", "quantity", "price", "image"];
const icons = {
    "Plante d'intérieur": `
        <svg viewBox="0 0 64 64" width="50" height="50" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M32 55V28" stroke="#828650" stroke-width="3" stroke-linecap="round"/>
            <path d="M32 35C15 35 10 23 12 10C25 10 36 17 32 35Z" fill="#828650"/>
            <path d="M32 29C32 15 43 8 55 10C56 23 48 33 32 29Z" fill="#828650"/>
            <path d="M20 55H44L41 44H23L20 55Z" fill="#828650"/>
        </svg>
    `,

    "Aromatique": `
        <svg viewBox="0 0 64 64" width="50" height="50" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M32 55V12" stroke="#828650" stroke-width="3" stroke-linecap="round"/>
            <path d="M32 25C20 25 15 17 17 9C27 9 33 15 32 25Z" fill="#828650"/>
            <path d="M32 35C44 35 49 27 47 19C37 19 31 25 32 35Z" fill="#828650"/>
            <path d="M32 44C21 44 17 37 19 31C28 31 33 36 32 44Z" fill="#828650"/>
            <path d="M32 55H18" stroke="#828650" stroke-width="3" stroke-linecap="round"/>
        </svg>
    `,

    "Arbre fruitier": `
        <svg viewBox="0 0 64 64" width="50" height="50" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M32 55V35" stroke="#828650" stroke-width="4" stroke-linecap="round"/>
            <path d="M32 55H20M32 55H44" stroke="#828650" stroke-width="3" stroke-linecap="round"/>
            <circle cx="21" cy="22" r="11" fill="#828650"/>
            <circle cx="42" cy="22" r="11" fill="#828650"/>
            <circle cx="32" cy="13" r="11" fill="#828650"/>
            <circle cx="21" cy="22" r="3" fill="#E8EBD9"/>
            <circle cx="42" cy="22" r="3" fill="#E8EBD9"/>
        </svg>
    `,

    "Plante ornementale": `
        <svg viewBox="0 0 64 64" width="50" height="50" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M32 49V17" stroke="#828650" stroke-width="3" stroke-linecap="round"/>
            <path d="M32 29C20 29 14 21 15 12C26 11 33 18 32 29Z" fill="#828650"/>
            <path d="M32 37C44 37 50 29 49 20C38 19 31 26 32 37Z" fill="#828650"/>
            <path d="M32 49C21 49 17 42 18 35C27 34 33 41 32 49Z" fill="#828650"/>
            <path d="M18 55H46L42 49H22L18 55Z" fill="#828650"/>
        </svg>
    `,

    "Succulente": `
        <svg viewBox="0 0 64 64" width="50" height="50" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M32 48C18 48 12 37 18 27C23 18 41 18 46 27C52 37 46 48 32 48Z" fill="#828650"/>
            <path d="M32 42C24 35 25 22 32 12C39 22 40 35 32 42Z" fill="#828650"/>
            <path d="M32 49V55" stroke="#828650" stroke-width="3" stroke-linecap="round"/>
            <path d="M20 55H44L41 49H23L20 55Z" fill="#828650"/>
        </svg>
    `
};
// console.log(icons["Ornementale"]);
// console.log(icons)
function el(tag, className, text) {
    const node = document.createElement(tag)
    node.className = className
    node.textContent = text
    return node
}

function creatCard(plant) {
    const card = el("article", "card bg-white rounded-2xl shadow-md hover:shadow-xl transition duration-300 overflow-hidden border border-gray-100 hover:-translate-y-1 " + (critiQ(plant) ? "is-critical" : ""))
    const media = el("div", "card-media h-48 bg-green-50 flex items-center justify-center overflow-hidden")
    if (plant.image) {
        const img = el("img")
        img.src = plant.image
        img.alt = plant.name
        img.loading = "lazy"

        img.addEventListener("error", () => { media.innerHTML = icons[plant.category] || "+"; });

        media.append(img)

    } else {
        media.innerHTML = icons[plant.category] || "+";
        media.setAttribute("aria-hidden", "true")
    }
    const body = el("div", "card-body p-5 space-y-3")
    body.append(el("h2", "font-['Caveat'] text-4xl text-[#4d673a]", plant.name))
    if (plant.scientificName) {
        body.append(el("p", "card-sci text-bold italic text-gray-900", plant.scientificName))
    }
    body.append(el("p", "card-meta text-bold text-[#828650]", `Categorie : ${plant.category} `))
    body.append(el("p", "card-meta text-bold text-[#828650]", `Exposition :  ${plant.exposition}`))

    body.append(el("p", "card-meta text-bold text-[#828650]", `Arrosage : ${plant.watering}`))
    body.append(el("p", "card-meta text-bold text-[#828650]", `Stock : ${plant.quantity} unit`))
    body.append(el("p", "card-price text-lg font-bold text-green-700", ` ${plant.price} dh`))

    if (critiQ(plant)) body.append(el("span", "badge text-red-500 text-bold", "stock critique"))
    const actions = el("div", "card-action flex gap-3 p-5 pt-0")
    const editbtn = el("button", "secondary flex-1 py-2 rounded-xl bg-green-600 hover:bg-green-700 text-white font-medium transition ", "modifier")
    editbtn.dataset.action = "edit"
    editbtn.dataset.id = plant.id

    const deletbtn = el("button", "dange flex-1 py-2 rounded-xl bg-red-600 hover:bg-red-700 text-white font-medium transition", "supprimer")
    deletbtn.dataset.action = "delete"
    deletbtn.dataset.id = plant.id
    deletbtn.setAttribute("aria-label", `Supprimer ${plant.name}`);
    actions.append(editbtn, deletbtn);

    card.append(media, body, actions);
    return card;
}

export function renderPlants(visiblPlnt, tCount) {
    const grid = document.querySelector("#plants-grid")
    grid.textContent = ""
    document.querySelector("#count").textContent = `${visiblPlnt.length} plante(s) affichées sur ${tCount}`

    if (visiblPlnt.length === 0) {
        const msg = tCount === 0 ? "L'inventaire est vide .ajouter votre 1er plante avec le formulaire" : "Aucune plante ne correspond à votre recherche. Modifiez la recherche ou le filtre.";

        grid.append(el("div", "empty-state", msg))
        return


    }
    visiblPlnt.forEach(element => {
        grid.append(creatCard(element))
    });

}
export function renderLoadError(msg) {
    const grid = document.querySelector("#plants-grid")
    grid.textContent = ""
    grid.append(el("div", "empty-state", msg))
}

export function renderKp({ references, totalQuantity, totalValue, criticalCount }) {
    const kReferences = document.querySelector('#kReferences')
    const kQte = document.querySelector('#kQte')
    const kValue = document.querySelector('#kValue')
    const kCritical = document.querySelector('#kCritical')

    kReferences.textContent = references
    kQte.textContent = totalQuantity
    kValue.textContent = totalValue
    kCritical.textContent = criticalCount

}
//Remplissage des array automatiq cate expo arrosa
export function RempSelect(select, valu, placeholder, allOPp) {
    select.innerHTML = ""
    select.append(new Option(placeholder, allOPp ? "all" : ""))
    valu.forEach(v => select.append(new Option(v, v)))

}
export function fillDatalist(datalist, values) {
    datalist.innerHTML = "";
    values.forEach(v => datalist.append(new Option(v)));
}

// convertie les donner dans form en Array
export function getFrmData(frm) {
    const data = Object.fromEntries(new FormData(frm))  // object.fromEntries: methode de js accueiller les donner sous forme key et velleur et converti a un obj / new formData est API par js qui rassemblait les donner de input dans form
    field.forEach(f => { data[f] = (data[f] || "").trim() })
    return data

}
export function showFrmErrs(errors) {
    for (let f of field) {
        const er = document.querySelector("#error-" + f)
        const input = document.querySelector("#" + f)
        if (!er || !input) continue;
        er.textContent = errors[f] || ""
        if (errors[f]) {
            input.setAttribute("aria-invalid", "true")
        } else {
            input.setAttribute("aria-invalid", "false")
        }

    }
}
export function restFrm() {
    const plantForm = document.querySelector("#plantForm")
    plantForm.reset()
    showFrmErrs({})

}

export function showFrmsg(text) {
    const msg = document.querySelector("#msg")
    msg.textContent = text

}
export function fillForm(plant) {
    field.forEach(f => {
        const input = document.querySelector("#" + f)
        if (input) {
            input.value = plant[f] ?? "";
        }
    });
}
export function updFMode(editing) {

    const titleForm = document.querySelector("#titleForm")
    const sbtBtn = document.querySelector("#sbtBtn")
    const cancel = document.querySelector("#cancel")
    titleForm.textContent = editing ? "Modifiez la Plante " : "Ajouter une Plante "
    sbtBtn.textContent = editing ? "Enregistrer les modification " : "Ajouter la plante"
    cancel.hidden = !editing


}

export function weatherLoad() {
    const box = document.querySelector("#weatherRst")
    box.className = "wather mt-4 rounded-2xl border border-green-100 bg-white p-6 shadow-bold flex items-center gap-3 text-green-700"
    box.textContent = ""
    box.append(el("span", "w-5 h-5 rounded-full border-4 border-green-200 border-t-green-600 animate-spin"), el("p", "text-bold font-medium", "Chargement de la météo..."))


}
export function renderWeat(wather, advice) {
    const box = document.querySelector("#weatherRst")

    box.className = "weather mt-5 rounded-3xl border border-green-100 bg-gradient-to-br from-green-50 via-white to-emerald-100 p-6 shadow-md"
    box.textContent = ""
    const header = el("div", "flex flex-wrap items-center justify-between gap-3 mb-6");

    header.append(
        el("h3", "text-xl font-bold text-green-900",
            `${wather.city}, ${wather.country || ""}`),
        el("span", "rounded-full bg-green-100 px-3 py-1 text-xs font-semibold text-green-700",
            "Météo actuelle")
    );

    // Temperature
    const temperature = el("div", "text-center mb-6");

    temperature.append(
        el("p", "text-bold font-medium text-slate-500", "Température actuelle"),
        el("p", "text-6xl font-bold text-green-700 my-2",
            `${wather.temperature}°C`),
        el("p", "text-bold text-slate-500", "Conditions météorologiques")
    );

    // Informations météo
    const infos = el("div", "grid grid-cols-1 bold:grid-cols-2 gap-4 mb-6");

    const wind = el("div", "rounded-2xl bg-white border border-green-100 p-4");
    wind.append(
        el("p", "text-bold text-slate-500 mb-2", "Vent"),
        el("p", "text-xl font-bold text-slate-800",
            `${wather.wind} km/h`)
    );

    const rain = el("div", "rounded-2xl bg-white border border-green-100 p-4");
    rain.append(
        el("p", "text-bold text-slate-500 mb-2", "Précipitations"),
        el("p", "text-xl font-bold text-slate-800",
            `${wather.precipitation} mm`)
    );

    infos.append(wind, rain);

    // Conseil
    const conseil = el("div",
        "rounded-2xl bg-green-100 border border-green-200 p-4");

    conseil.append(
        el("p", "font-bold text-green-900 mb-2", "Conseil pour vos plantes"),
        el("p", "text-bold text-green-800 leading-relaxed", advice)
    );

    box.append(header, temperature, infos, conseil);
}

export function weathererrorLoad(msg) {
    const box = document.querySelector("#weatherRst")
    box.className = "watherError mt-4 rounded-2xl border border-red-200 bg-red-50 p-5 text-bold font-medium text-red-700"
    box.textContent = msg


}