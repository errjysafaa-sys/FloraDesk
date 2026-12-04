// ajouter une plante 
import { loadplant, getWeather, getAdvic } from "./api.js";
import * as view from "./render.js";
import { categ, expo, watering, cty, defaultCity } from "./config.js";
import { validateP, plant } from "./validation.js";
import { comtKpi, setPlants, addPlnt, updatPlant, getPlantsId, getPlants, deletPlnt, setFilter,getVisiblPlnts } from "./state.js";
import { loadCity, sauvgarder, loadplt, saveCity } from "./storage.js";
let edit = null
function updateView() {

    const plants = getPlants();

    view.renderKp(comtKpi(plants));

    view.renderPlants(
        getVisiblPlnts(),
        plants.length
    );
}


function AffFSubmit(event) {
  event.preventDefault()
  const plantForm = document.querySelector("#plantForm")
  const raw = view.getFrmData(plantForm)
  const errors = validateP(raw)
  view.showFrmErrs(errors)
  if (Object.keys(errors).length > 0) return
  const data = plant(raw)
 if (edit === null) {

    addPlnt(data)
    view.showFrmsg(`${data.name} a été ajoutée`)

} else {

    updatPlant(edit, data)
    view.showFrmsg(`${data.name} a été modifiée`)
}
edit = null;
  view.restFrm();
  view.updFMode(false)
  saveAndUpdate();

}

function saveAndUpdate() {
  sauvgarder(getPlants());
  updateView();
}
function cancelEdit() {
  edit = null
  view.restFrm()
  view.showFrmErrs({})
  view.updFMode(false)
}

function handGridclick(event) {
  const nom = document.querySelector("#name")
  const plantForm = document.querySelector("#plantForm")
  const button = event.target.closest("button[data-action]")
  if (!button) return

  const id = button.dataset.id
  const plant = getPlantsId(id)
  if (!plant) return

  if (button.dataset.action === "edit") {
    edit = id
    view.fillForm(plant)
    view.updFMode(true)
    view.showFrmErrs("")
    plantForm.scrollIntoView({ behavior: "smooth" })
    nom.focus()
  }
  if (button.dataset.action === "delete") {
    if (confirm(`Supprimer <${plant.name} del'inventaire ?>`)) deletPlnt(id)
    if (edit === id) cancelEdit()
    saveAndUpdate();

  }
}

async function loadWTr(c) {
  if (!c) {
    view.weathererrorLoad("Veillez saisir le nom d'une ville")
    return
  }
  view.weatherLoad()
  try {

    const weat = await getWeather(c)
    view.renderWeat(weat, getAdvic(weat))
    saveCity(c)
  } catch (error) {
    const msg = error instanceof TypeError ? "Erreur réseau :vérifier votre Connection internet " : error.message
    view.weathererrorLoad(msg)

  }

}
async function init() {
  const plantForm = document.querySelector("#plantForm")
  const cancel = document.querySelector("#cancel")
  const plt = document.querySelector("#plants-grid")
  const searshInp = document.querySelector("#searshInp")
  const cat = document.querySelector("#category-filter")
  const sortSelect = document.querySelector("#sortSelect")

  const inputCity = document.querySelector("#inputCity")

  const weatherF = document.querySelector("#weatherF")

  view.RempSelect(document.querySelector("#category"), categ, "_Choisir_")
  view.RempSelect(document.querySelector("#exposition"), expo, "_Choisir_")
  view.RempSelect(document.querySelector("#watering"), watering, "_Choisir_")
  view.RempSelect(document.querySelector("#category-filter"), categ, "Toutes les categories", true)
  view.fillDatalist(document.querySelector("#listCity"),cty);

  plantForm.addEventListener("submit", AffFSubmit)
  cancel.addEventListener("click", cancelEdit)
  plt.addEventListener("click", handGridclick)
  searshInp.addEventListener("input", e => {
    setFilter("search", e.target.value)
    updateView()
  })
  cat.addEventListener("change", e => {
    setFilter("category", e.target.value)
    updateView();
  })
  sortSelect.addEventListener("change", e => {
    setFilter("sort", e.target.value)
        updateView();
  })
  weatherF.addEventListener("submit", e => {
    e.preventDefault()
    loadWTr(inputCity.value.trim())

  })

  try {
  const saved = loadplt();

if (saved.length > 0) {
    setPlants(saved)
} else {
    const data = await loadplant()
    setPlants(data);
}

updateView();
  } catch (error) {
    view.renderLoadError(
      "Impossible de charger l'inventaire. Lancez le projet avec un serveur local (ex. Live Server)."
    );
  }

  const city = loadCity() || defaultCity
  inputCity.value = city
  loadWTr(city)
}
init();