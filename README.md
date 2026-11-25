# Oui Mon Général ! — site web

## Lancer le site
    node server.js
Puis ouvrir http://localhost:3000 (Node.js 18+ requis, aucune dépendance).

Les réservations sont enregistrées dans `data/reservations.json`.
Un créneau réservé devient indisponible pour tout le monde.
Pour voir les réservations : lancer `ADMIN_KEY=motdepasse node server.js` puis ouvrir
http://localhost:3000/api/reservations?key=motdepasse

Si on ouvre simplement `index.html` sans le serveur, le site fonctionne en mode démo :
les réservations ne sont gardées que dans ce navigateur.

## Modifier le contenu
- Carte, prix, textes FR/EN, e-mail, créneaux : `js/data.js`
- Photos des plats : déposer des JPG dans `images/` avec ces noms :
  oeufs-mayo, chou-fleur, supions, girolles, poitrine-boeuf, cassoulet, pave-veau,
  croque-comte, la-totale, pavlova, baba-rhum, profiterole (ex. `images/cassoulet.jpg`).
  Tant qu'une photo manque, une illustration d'assiette s'affiche à sa place.
- Logo : `assets/logo.svg`

## Aperçu
`apercu-oui-mon-general.html` est une version tout-en-un (un seul fichier) pour regarder le site.
Les réservations y fonctionnent en mode démo (gardées dans le navigateur seulement).
Après une modification, la version complète reste celle du dossier (index.html + css/ + js/ + images/).
