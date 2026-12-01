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
    const card = el("article", "card" + (critiQ(plant) ? "is-critocal" : "")) // dans ce ligne en creerty un carte mais si stock 0 creery autre class
    const media = el("div", "card-media")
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
    const body = el("div", "card-body")
    body.append(el("h3", "", plant.name))
    if (plant.scientificName) body.append(el("p", "card-sci", plant.scientificName))
    body.append(el("p", "card-meta", `${plant.category} . ${plant.exposition}`))
    body.append(el("p", "card-meta", `Arrosage : ${plant.watering}`))
    body.append(el("p", "card-meta", `Stock:${plant.quantity} unit`))
    body.append(el("p", "card-price", `${plant.price} dh`))

    if (critiQ(plant)) body.append(el("span", "badge", "stock critique"))
    const actions = el("div", "card-action")
    const editbtn = el("button", "secondary", "modifier")
    editbtn.dataset.action = "edit"
    editbtn.dataset.id = plant.id

    const deletbtn = el("button", "danger", "supprimer")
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
export function renderLoadError(msg){
        const grid = document.querySelector("#plants-grid")
grid.textContent=""
grid.append(el("div","empty-state",msg))
}

export function renderKp({ references, totalQuantity, totalValue, criticalCount }) {
    const kreference=document.querySelector('#kReferences')
        const kQte=document.querySelector('#kQte')
    const kValue=document.querySelector('#kValue')
    const kCritical=document.querySelector('#kCritical')

    kreference.textContent=references

    kQte.textContent=totalQuantity
    kValue.textContent=totalValue
kCritical.textContent=criticalCount

}