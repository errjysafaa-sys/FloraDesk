// render.js → el, createCard, renderPlants, puis un main.js minimal avec init() qui charge, stocke et affiche. Vous voyez alors les cartes et le badge « Stock critique », avec l'empty state.
const fields =["name", "scientifiqName","categorie","exposition","watering","quantitie","price","image"]
const icons={"plante d'intérieur":"icons/indoor.svg",
    "Aromantique":"icons/aromantic.svg",
    "Arbre fruitier":"icons/succulent.svg",
    "Ornementale":"icons/ornamental.svg"
    }
    // console.log(icons["Ornementale"]);
    // console.log(icons)
    function el(tag,className,text){
        const node=document.createElement(tag)
        node.className=className
        node.text=text
        return node
    }