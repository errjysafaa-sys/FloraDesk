const kplant="plants"
const kcity ="city"

export function sauvgarder(p){

    localStorage.setItem(kplant,JSON.stringify(p))
}


export function loadplant(){
    const data=localStorage.getItem(kplant)
    return data? JSON.parse(data):[]

}
