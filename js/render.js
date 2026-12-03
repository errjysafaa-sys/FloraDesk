// render.js → el, createCard, renderPlants, puis un main.js minimal avec init() qui charge, stocke et affiche. Vous voyez alors les cartes et le badge « Stock critique », avec l'empty state.
import { critiQ } from "./state.js"

const field = ["name", "scientificName", "category", "exposition", "watering", "quantity", "price", "image"];
const icons = {
    "plante d'intérieur": "icons/indoor.svg",
    "Aromantique": "icons/aromantic.svg",
    "Arbre fruitier": "icons/succulent.svg",
    "Ornementale": "icons/ornamental.svg"
}
// console.log(icons["Ornementale"]);
// console.log(icons)
function el(tag, className, text) {
    const node = document.createElement(tag)
    node.className = className
    node.textContent = text
    return node
}

function creatCard(plant) {
    const card = el("article", "card bg-white rounded-2xl shadow-md hover:shadow-xl transition duration-300 overflow-hidden border border-gray-100 hover:-translate-y-1" + (critiQ(plant) ? "is-critocal" : "")) // dans ce ligne en creerty un carte mais si stock 0 creery autre class
    const media = el("div", "card-media h-48 bg-green-50 flex items-center justify-center overflow-hidden")
    if (plant.image) {
        const img = el("img")
        img.src = plant.image
        img.alt = plant.className
        img.loading = "Aucun"

        img.addEventListener("error", () => { media.textContent = icons[plant.category] || "+"; });

        media.append(img)

    } else {
        media.textContent = icons[plant.category] || "+"
        media.setAttribute("aria-hidden", "true")
    }
    const body = el("div", "card-body p-5 space-y-3")
    body.append(el("h3", "text-xl font-bold text-gray-800", plant.name))
    if (plant.scientificName) {
        body.append(el("p", "card-sci text-sm italic text-gray-500", plant.scientificName))
        body.append(el("p", "card-meta text-sm text-gray-600", `${plant.category} . ${plant.exposition}`))
        body.append(el("p", "card-meta text-sm text-gray-600", `Arrosage : ${plant.watering}`))
        body.append(el("p", "card-meta text-sm text-gray-600", `Stock:${plant.quantity} unit`))
        body.append(el("p", "card-price text-lg font-bold text-green-700", `${plant.price} dh`))
    }
    if (critiQ(plant)) body.append(el("span", "badge", "stock critique"))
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
export function RempSelect(select, placeholder, valu, allOPp) {
    select.innerHtML = ""
    select.append(new Option(placeholder, allOPp) ? "all" : "")
    valu.forEach(v => select.append(new Option(v, v)))

}
// convertie les donner dans form en Array
export function getFrmData(frm) {
    const data = Object.fromEntries(new FormData(frm))  // object.fromEntries: methode de js accueiller les donner sous forme key et velleur et converti a un obj / new formData est API par js qui rassemblait les donner de input dans form
    field.forEach(f => { data[f] = (data[f] || "").trim() })
    return data

}
export function showFrmErrs(errors) {
    for (let f of field) {
        const er = document.querySelector("#error-")
        const input = document.querySelector(f)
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
    field.forEach(f => document.querySelector(f).value = plant[f] ?? "")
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
    box.className = "wather"
    box.textContent = ""
    box.append(el("span", "loader"), document.createTextNode("Chargement de la météo..."))


}
export function renderWeat(wather, advice) {
    const box = document.querySelector("#weatherRst")

    box.className = "weather"
    box.textContent = ""
    box.append(
        el("p", "", `${wather.city},${wather.country || ""}`),
        el("p", "wather-temp", `${wather.temperature}°C`),
        el("p", "", `Vent:${wather.wind}km/h .Précipitations :${wather.preciption}mm`),
        el("p", "", `Conseil : ${advice}`)

    )

}

export function weathererrorLoad(msg) {
    const box = document.querySelector("#weatherRst")
    box.className = "watherError"
    box.textContent = msg


}