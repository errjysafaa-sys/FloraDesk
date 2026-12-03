// ajouter une plante 
import { loadplant } from "./api.js";
import { setPlants, getPlants,comtKpi } from "./state.js";
import * as view from "./render.js";
import { validateP,plant } from "./validation.js";
import { addPlnt,updatPlant,getPlantsId,getPlants } from "./state.js";
let edit=null
function updateView() {
view.renderKp(comtKpi(getPlants()));
  view.renderPlants(getPlants());
}

async function init() {
  try {
    const plants = await loadplant();

    setPlants(plants);

    updateView();
  } catch (error) {
    view.renderLoadError("Impossible de charger l'inventaire.");
  }
}
function AffFSubmit(event){
  event.preventDefault()
  const plantForm=document.querySelector("#plantForm")
  const errors= validateP(raw)
  const raw=view.getFormData(plantForm)
  view.showFrmErrs(errors)
  if(Object.keys(errors).length>0)return
  const data =plant(raw)
  if(edit===null){
    addPlnt(data)
    view.showFrmErrs(`<${data.name}>a été ajoutée`)

  }else{
    updatPlant(edit,data)
    view.showFrmErrs(`${data.name} a été modifiée`)
  } edit = null;
  view.resetForm();
  saveAndUpdate();

}
function cancelEdit(){
  edit=null
  view.restFrm()
  view.showFrmErrs("")
}

function handGridclick(event){
  const nom=document.querySelector("#nom")
  const plantForm=document.querySelector("#plantForm")
  const button =event.target.closest("button[adata-action]")
  if(!button)return

  const id =button.dataset.id
  const plant=getPlantsId(id)
  if(!plant)return
  
  if(button.dataset.action==="edit"){
    edit=id
    view.fillForm(plant)
    view.setformMode(true)
    view.showFrmErrs("")
    plantForm.scrollIntoView({behavior:"smoth"})
    nom.focus()

  }
}
init();