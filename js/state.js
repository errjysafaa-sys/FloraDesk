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
// console.log(getPlantsId)

export function critiQ(plant){
    return plant.quantity <=criStock
}
export function comtKpi(plants){
    return{
        references:plants.length  ,
        totalQuantity:plants.reduce((total,plant)=>{
             return total+plant.quantity},0),
             totalValue:plants.reduce((total,plant)=>{
                return total+ plant.quantity * plant.price},0),
                criticalCount:plants.filter(plant=>plant.quantity<=5).length
    }
}


function gesID(){
    const maxn=state.plants.reduce((max,p)=>Math.max(max,Number(p.id.split("-")[1])),0)
    return "plt-"+String(maxn+1).padStart(3,"0")
}
export function addPlnt(d){
    state.plants.push({id:gesID(),...d})
}
export function updatPlant(id,data){
    state.plants=state.plants.map(p=>(p.id===id?{...p,...data}:p))
}
export function deletPlnt(id){
    state.plants=state.plants.filter(p=>p.id !==id)
}