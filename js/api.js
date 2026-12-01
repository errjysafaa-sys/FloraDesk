export async function loadplant(){
    const response=await fetch("data/plants.json")
    if(!response.ok)throw new Error("aucun donner")
        return response.json
}