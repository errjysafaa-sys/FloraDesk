export async function loadplant(){
    const response=await fetch("./plants.json")
    if(!response.ok)throw new Error("Impossible de charger data")
    
    const data=await response.json()
    return data.plants


}

// console.log(loadplant)

export async function Getgeographie(city){
  const url = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1&language=fr`;
const response =await fetch(url)
if(!response.ok) throw new Error("Aucun service de votre géographie")
    const data =await response.json()
if(!data.results  || data.results.length ===0) throw new Error ("Aucun ville")

    const {name, latitude, longitude,country}= data.results[0]
    return {name, latitude, longitude,country}

}
// console.log(Getgeographie)
export async function getWeather (city){
    const place =await Getgeographie(city)
    const url= `https://api.open-meteo.com/v1/forecast?latitude=${place.latitude}&longitude=${place.longitude}` +
    `&current=temperature_2m,precipitation,wind_speed_10m`
    const response =await fetch(url)
    if(!response.ok)throw new Error("Le service méréo ne repond pas .")
        const data=await response.json()

    return{
        city:place.name,
        country:place.country,
        temperature:data.current.temperature_2m,
        precipitation:data.current.precipitation,
    wind: data.current.wind_speed_10m
    }
}
export function getAdvic({temperature,precipitation,wind}){
    if (precipitation>0) return"Risque de pluie : réduire l'arrosage extérieur. "
    if(temperature>=35)return"Forte chaleur: surveiller l'hydratation des plantes"
    if(wind>=40)return "Vent fort : protéger les jeunes plants"
      if (temperature <= 5) return "Risque de froid : rentrer les plantes fragiles.";
        return "Conditions normales : arrosage habituel.";



}

// console.log(getWeather)