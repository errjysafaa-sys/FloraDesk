# 🌿 FloraDesk — Inventaire de pépinière

Application web **Front-End 100 % Vanilla JS** (HTML5, CSS3, JavaScript ES6) pour gérer l'inventaire d'une pépinière.

- **lien du projet** :

Application déployée (Vercel) : [Voir FloraDesk](https://floradesk-livid.vercel.app/#Inventaire)

Gestion du projet (Jira) :[ Voir le Board Jira](https://errjysafaa.atlassian.net/jira/software/projects/FLOR/list?jql=project%20%3D%20FLOR%20ORDER%20BY%20cf%5B10019%5D%20ASC)

Dépôt GitHub :[ Voir le code source](https://github.com/errjysafaa-sys/FloraDesk)



## Fonctionnalités
- **Tableau de bord** : nombre de références, quantité totale, valeur du stock (DH), nombre de stocks critiques (`reduce` / `filter`).
- **CRUD complet** : ajouter, modifier, supprimer (avec confirmation) une plante, sans rechargement de page.
- **Validation Regex** du formulaire avec messages d'erreur accessibles.
- **Badge « Stock critique »** dès que `quantité <= 5`.
- **Recherche** (nom commun ou scientifique), **filtre** par catégorie, **tri** (nom, prix, quantité).
- **États d'interface** : chargement, erreur, liste vide / aucun résultat.
- **Météo par ville** (API Open-Meteo, sans clé) + conseil d'entretien.
- **Bonus** : sauvegarde `localStorage` (inventaire + dernière ville).

## Lancer le projet
Les modules ES6 et `fetch("data/plants.json")` demandent un serveur local (ouvrir `index.html` en double-clic ne fonctionne pas) :

- **VS Code** : extension *Live Server* → clic droit sur `index.html` → *Open with Live Server*
- ou, avec Python : `python -m http.server 5500` puis ouvrir http://localhost:5500

## Structure
```
FloraDesk/
├── index.html          # structure sémantique de la page
├── data/plants.json    # données initiales
├── js/
│   ├── config.js       # constantes (catégories, villes, seuil critique)
│   ├── api.js          # fetch : plants.json + météo Open-Meteo
│   ├── store.js        # state + CRUD + KPIs + filtre/tri
│   ├── validation.js   # Regex et validation du formulaire
│   ├── storage.js      # localStorage
│   ├── render.js       # affichage (DOM)
│   └── main.js         # point d'entrée + événements
└── docs/
    ├── EXPLICATIONS.md       # explication de chaque fichier et fonction
    └── GIT_ET_PLANIFICATION.md  # commits conventionnels + backlog Jira
```

## Scénario de test (jour 5)
1. Au chargement : les plantes de `plants.json` s'affichent, les KPIs sont corrects, le badge « Stock critique » apparaît sur celles dont la quantité est ≤ 5.
2. Ajouter une plante valide → apparaît, KPIs mis à jour. Ajouter avec « R2 » / quantité « -1 » → erreurs affichées.
3. Modifier la quantité d'une plante à 3 → badge « Stock critique » apparaît.
4. Supprimer → confirmation, puis la carte disparaît.
5. Rechercher « citrus » → Oranger et Citronnier ; rechercher « zzz » → message « Aucune plante ».
6. Filtre « Succulente » + tri « Prix décroissant ».
7. Météo : « Safi » OK ; « Xyzabc » → message d'erreur ; couper internet → erreur réseau.
8. Recharger la page → les modifications sont conservées (localStorage).
9. Tester à 360 px, 768 px et 1280 px de large.
## Screenshots

###  Header +tableau de bord
![Dashboard](./images/TableauBord.png)

### Ajouter une Plante
![Inventory](./images/AjouterPlante.png)

### Inventory
![Inventory](./images/Inventaire.png)

### Weather
![Weather](./images/Meteo.png)

### Footer
![Inventory](./images/footer.png)
