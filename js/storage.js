const kplant="plants"
const kcity ="city"

export function sauvgarder(p){

    localStorage.setItem(kplant,JSON.stringify(p))
}


export function loadplt(){
    try{

          const data=localStorage.getItem(kplant)
    return data? JSON.parse(data):[]
    }catch(error){

         console.error("Erreur LocalStorage:", error)
        return []
    }
  

}
export function saveCity(city){
    localStorage.setItem(kcity,city)
}
export function loadCity() {
    return localStorage.getItem(kcity) || "";
}