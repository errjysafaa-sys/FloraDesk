
import { categ, expo, watering } from "./config.js"

const reg = {
    name: /^[A-Za-zÀ-ÿ' -]{2,40}$/,     // lettres, espaces, apostr, tiret (2 à 40)
    scientificName: /^[A-Za-zÀ-ÿ. -]{0,60}$/,      // optionnel
    quantity: /^\d{1,5}$/,                   // entier positif
    price: /^\d{1,6}(\.\d{1,2})?$/,       // 12 / 12.50
    image: /^(https?:\/\/\S+)?$/i

}
 export function validateP(val) {
    const errors = {}

    if (!reg.name.test(val.name)) errors.name = "le nom doit contenir 2 à40 lettres Sans chiffre "

    if (val.scientificName && !reg.scientificName.test(val.scientificName)) errors.scientificName = "invalide"
    if (!categ.includes(val.category)) errors.category = "choisissez d'autre categorie"
    if (!expo.includes(val.exposition )) errors.exposition = "choisissez une expossition"
    if (!watering.includes(val.watering)) errors.watering = "Choisissez un type d'arrosage "
    if (!reg.price.test(val.price)) errors.price = "Entrer Number "
    if (!reg.image.test(val.image)) errors.image = "L'URL doit commencer par http:// ou https://."
    if (!reg.quantity.test(val.quantity)) errors.quantity = "Entrer la Quantité en entier "

return errors
}

export function plant(raw){
    return{
        name:raw.name,
        scientificName:raw.scientificName,
        category:raw.category,
        exposition:raw.exposition,
        watering:raw.watering,
        quantity:Number(raw.quantity),
        price:Number(raw.price),
        image:raw.image


    }
}