// ajouter une plante 
import { loadplant } from "./api.js";
import { setPlants, getPlants,comtKpi } from "./state.js";
import * as view from "./render.js";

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

init();