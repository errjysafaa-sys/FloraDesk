import { criStock } from "./config.js"
const state = {

    plants: [],
    search: "",
    category: "all",
    sort: "nameAsc"
}

// 
export function setPlants(list) { state.plants = list; } //  pour stocker les plante dans liste 

export const getPlants = () => state.plants  // fnt pour recuperer les donner de plantes
export const setFilter = (key, value) => state[key] = value // pour changer le search tri categorie 
export const getPlantsId = (id) => {
    return state.plants.find(function (p) {
        return p.id === id   //pour trouver un plante par ID 
    })
}
// console.log(getPlantsId)

export function critiQ(plant) {
    return plant.quantity <= criStock
}
export function comtKpi(plants) {
    return {
        references: new Set(plants.map(p => p.category)).size,
        totalQuantity: plants.reduce((total, plant) => {
            return total + plant.quantity
        }, 0),
        totalValue: plants.reduce((total, plant) => {
            return total + plant.quantity * plant.price
        }, 0),
        criticalCount: plants.filter(plant => plant.quantity <= 5).length
    }
}


function gesID() {
    //   const maxn = state.plants.reduce((max, p) => {
    //         const number = Number(p.id?.split("-")[1]) || 0
    //         return Math.max(max, number)
    //     }, 0)
    //         return "plt-" + String(maxn + 1).padStart(3, "0")
    return crypto.randomUUID()

}
export function addPlnt(d) {
    state.plants.push({ id: gesID(), ...d })
}
export function updatPlant(id, data) {
    state.plants = state.plants.map(p => (p.id === id ? { ...p, ...data } : p))
}
export function deletPlnt(id) {
    state.plants = state.plants.filter(p => p.id !== id)
}

export function sortPln(list, crit) {
    const copy = [...list]
    switch (crit) {
        case "nameAsc": return copy.sort((a, b) => a.name.localeCompare(b.name, "fr"))
        case "namDesc": return copy.sort((a, b) => b.name.localeCompare(a.name, "fr"))
        case "prixAsc": return copy.sort((a, b) => a.price - b.price)
        case "prixDesc": return copy.sort((a, b) => b.price - a.price)
        case "qteAsy": return copy.sort((a, b) => a.quantity - b.quantity);
        case "qteDesc": return copy.sort((a, b) => b.quantity - a.quantity);
        default:
            return copy;
    }


}
export function getVisiblPlnts() {
    const visible = state.search.trim().toLocaleLowerCase()
    const filtred = state.plants.filter(p => {
        const recherche = p.name.toLocaleLowerCase().includes(visible) ||
            (p.scientificName || "").toLocaleLowerCase().includes(visible);

        const Rcategorie = state.category === "all" || p.category === state.category;

        return recherche && Rcategorie && p.quantity > 0;
    });
    return sortPln(filtred, state.sort)
}