import { criStock} from "./config.js"
const state={

    plants:[],
    search:"",
    categorie:"all",
    sort:"name-asc"
}

// 
export function setPlants(list) { state.plants = list; } //  pour stocker les plante dans liste 

export const getPlants=()=>state.plants  // fnt pour recuperer les donner de plantes
export const setFilter=(key,value)=> state[key]=value // pour changer le search tri categorie 
export const getPlantsId=(id)=>{return state.plants.find(function(p){
    return p.id ===id   //pour trouver un plante par ID 
})}
console.log(getPlantsId)