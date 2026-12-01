export async function loadplant(){
    const response=await fetch("data/plants.json")
    if(!response.ok)throw new Error("Impossible de charger data")
    
    const data=await response.json()
    return data.plants


}