/* =========================================================
   Oui Mon Général ! — site content
   Edit this file to change the menu, prices, texts, e-mail…
   ========================================================= */

window.OMG_CONFIG = {
  email: "bonjour@oui-mon-general.fr",      
  phone: "01 47 83 76 66",
  maxGuests: 10,                            // au-delà : appel téléphonique
  tablesPerSlot: 1,                         // 1 = un créneau ne peut être réservé qu'une fois
  daysAhead: 60,                            // réservation possible jusqu'à J+60
  lunchSlots:  ["12:00", "12:30", "13:00", "13:30", "14:00"],
  dinnerSlots: ["19:00", "19:30", "20:00", "20:30", "21:00", "21:30"]
};

/* ---------- interface texts ---------- */
window.OMG_I18N = {
  fr: {
    "nav.open": "Ouvrir le menu", "nav.close": "Fermer le menu",
    "nav.home": "Accueil", "nav.bookShort": "Réserver",
    "hero.open": "Ouvert maintenant · Paris 7e", "hero.closed": "Lun – Ven · 7h30 – 23h · Paris 7e", "nav.story": "Notre histoire", "nav.menu": "La carte",
    "nav.plates": "Les assiettes", "nav.book": "Réserver une table",
    "nav.info": "Horaires & accès", "nav.contact": "Contact",

    "hero.eyebrow": "Bistrot · Brasserie · Cave — Paris 7e",
    "hero.lede": "On vient pour boire, bien boire, et manger, bien manger.",
    "hero.book": "On vous garde une table ?", "hero.menu": "Fait faim ? La carte",

    "story.kicker": "Notre histoire",
    "story.title": "Un bistrot <em>moderne</em> et traditionnel",
    "story.p1": "Oui Mon Général ! est un bistrot convivial et chaleureux où l'on vient pour boire, bien boire et manger, bien manger.",
    "story.p2": "Cet endroit, à la fois moderne et traditionnel, est habité par Stéphane Reynaud, Émilie et Sébastien, réunis autour du goût du bon produit.",
    "story.p3": "La carte des vins fait la part belle à des grands noms comme à des petits nouveaux — la qualité comme gage de gourmandise.",
    "story.s1": "passionnés réunis autour du bon produit",
    "story.s2": "la brasserie ouvre ses portes, du lundi au vendredi",
    "story.s3": "grands noms et petits nouveaux à la carte des vins",

    "menu.kicker": "La carte", "menu.title": "Fait faim, <em>fait soif…</em>",
    "menu.lede": "La carte bouge avec le marché. Une question ? Demandez à kikivoussert. Prix nets, service compris.",
    "menu.onRequest": "Prix sur demande",

    "plates.kicker": "Les assiettes", "plates.title": "Ce qui sort de <em>la cuisine</em>",

    "book.kicker": "Réservation", "book.title": "Réserver <em>une table</em>",
    "book.lede": "Service du midi de 12h à 14h30, du soir de 19h à 22h, du lundi au vendredi. Chaque créneau ne peut être réservé qu'une seule fois.",
    "book.large": "Plus de 10 ? On s'organise au téléphone :",
    "book.s1": "Combien de personnes, et quand ?", "book.guests": "Nombre de personnes",
    "book.date": "Date", "book.check": "Voir les disponibilités",
    "book.s2": "Choisissez votre heure", "book.lunch": "Déjeuner", "book.dinner": "Dîner",
    "book.free": "Disponible", "book.taken": "Déjà réservé", "book.back": "Retour",
    "book.s3": "Vos coordonnées", "book.name": "Nom", "book.phone": "Téléphone", "book.email": "E-mail",
    "book.notes": "Une précision ? (allergies, terrasse…)",
    "book.confirm": "Confirmer la réservation",
    "book.doneTitle": "C'est noté, mon Général !", "book.again": "Nouvelle réservation",
    "book.pickDate": "Choisissez une date.",
    "book.weekend": "Nous sommes fermés le week-end — choisissez un jour du lundi au vendredi.",
    "book.past": "Cette date est passée.",
    "book.tooFar": "Réservations ouvertes jusqu'à {n} jours à l'avance.",
    "book.noneLeft": "Plus aucun créneau disponible ce jour-là. Essayez une autre date !",
    "book.fill": "Merci de renseigner votre nom, téléphone et un e-mail valide.",
    "book.slotGone": "Désolé, ce créneau vient d'être réservé. Choisissez-en un autre.",
    "book.netErr": "Une erreur est survenue. Réessayez ou appelez-nous.",
    "book.guest1": "personne", "book.guestN": "personnes",
    "book.recap": "{g} · {d}", "book.recapTime": "{g} · {d} à {t}",
    "book.doneText": "Table pour {g}, le {d} à {t}, au nom de {n}. Référence : {ref}. À très vite au 14 rue du Général Bertrand !",

    "info.kicker": "Horaires & accès", "info.title": "Passez <em>nous voir</em>",
    "info.restaurant": "Restaurant", "info.brasserie": "Brasserie", "info.brasserieHours": "de 7h30 à 23h",
    "info.days": "Jours", "info.daysVal": "Du lundi au vendredi", "info.weekend": "Week-end", "info.closed": "Fermé",
    "info.terrace": "Terrasse", "info.directions": "Itinéraire", "info.trip": "Retrouvez-nous sur Tripadvisor",
    "info.openNow": "Ouvert en ce moment", "info.closedNow": "Fermé en ce moment",
    "info.kitchenOpen": "· la cuisine est ouverte",

    "contact.kicker": "Contact", "contact.title": "Un mot, une table, <em>une soif ?</em>",
    "contact.phone": "Téléphone", "contact.reviews": "Lire les avis",
    "footer.abuse": "L'abus d'alcool est dangereux pour la santé, à consommer avec modération."
  },
  en: {
    "nav.open": "Open menu", "nav.close": "Close menu",
    "nav.home": "Home", "nav.bookShort": "Book",
    "hero.open": "Open now · Paris 7th", "hero.closed": "Mon – Fri · 7:30am – 11pm · Paris 7th", "nav.story": "Our story", "nav.menu": "Menu",
    "nav.plates": "The plates", "nav.book": "Book a table",
    "nav.info": "Hours & location", "nav.contact": "Contact",

    "hero.eyebrow": "Bistro · Brasserie · Wine — Paris 7th",
    "hero.lede": "Come to drink — drink well — and eat — eat well.",
    "hero.book": "Shall we save you a table?", "hero.menu": "Hungry? The menu",

    "story.kicker": "Our story",
    "story.title": "A bistro both <em>modern</em> and traditional",
    "story.p1": "Oui Mon Général ! is a warm, friendly bistro where you come to drink, drink well, and eat, eat well.",
    "story.p2": "Both modern and traditional, the place is brought to life by Stéphane Reynaud, Émilie and Sébastien, brought together by a love of good produce.",
    "story.p3": "The wine list gives pride of place to great names and newcomers alike — quality as the promise of indulgence.",
    "story.s1": "food lovers united by great produce",
    "story.s2": "the brasserie opens its doors, Monday to Friday",
    "story.s3": "big names and newcomers on the wine list",

    "menu.kicker": "The menu", "menu.title": "Hungry? <em>Thirsty?</em>",
    "menu.lede": "The menu moves with the market. Any question? Ask whoever's serving you. Prices include service.",
    "menu.onRequest": "Price on request",

    "plates.kicker": "The plates", "plates.title": "Fresh from <em>the kitchen</em>",

    "book.kicker": "Reservations", "book.title": "Book <em>a table</em>",
    "book.lede": "Lunch 12pm – 2:30pm, dinner 7pm – 10pm, Monday to Friday. Each time slot can only be booked once.",
    "book.large": "More than 10 guests? Call us on",
    "book.s1": "How many guests, and when?", "book.guests": "Number of guests",
    "book.date": "Date", "book.check": "Check availability",
    "book.s2": "Pick your time", "book.lunch": "Lunch", "book.dinner": "Dinner",
    "book.free": "Available", "book.taken": "Already booked", "book.back": "Back",
    "book.s3": "Your details", "book.name": "Name", "book.phone": "Phone", "book.email": "E-mail",
    "book.notes": "Anything we should know? (allergies, terrace…)",
    "book.confirm": "Confirm booking",
    "book.doneTitle": "Yes sir, it's booked!", "book.again": "New booking",
    "book.pickDate": "Please choose a date.",
    "book.weekend": "We're closed at weekends — please pick a day from Monday to Friday.",
    "book.past": "This date has already passed.",
    "book.tooFar": "Bookings open up to {n} days ahead.",
    "book.noneLeft": "No slots left that day. Try another date!",
    "book.fill": "Please enter your name, phone and a valid e-mail.",
    "book.slotGone": "Sorry, this slot has just been taken. Please pick another one.",
    "book.netErr": "Something went wrong. Please try again or call us.",
    "book.guest1": "guest", "book.guestN": "guests",
    "book.recap": "{g} · {d}", "book.recapTime": "{g} · {d} at {t}",
    "book.doneText": "Table for {g} on {d} at {t}, under the name {n}. Reference: {ref}. See you soon at 14 rue du Général Bertrand!",

    "info.kicker": "Hours & location", "info.title": "Come and <em>see us</em>",
    "info.restaurant": "Restaurant", "info.brasserie": "Brasserie", "info.brasserieHours": "7:30am to 11pm",
    "info.days": "Days", "info.daysVal": "Monday to Friday", "info.weekend": "Weekend", "info.closed": "Closed",
    "info.terrace": "Terrace", "info.directions": "Directions", "info.trip": "Find us on Tripadvisor",
    "info.openNow": "Open now", "info.closedNow": "Closed now",
    "info.kitchenOpen": "· the kitchen is open",

    "contact.kicker": "Contact", "contact.title": "A word, a table, <em>a question?</em>",
    "contact.phone": "Phone", "contact.reviews": "Read the reviews",
    "footer.abuse": "Alcohol abuse is dangerous for your health — please drink responsibly."
  }
};

/* ---------- the menu ----------
   price: number in euros, or null (shown as "on request")
   note:  optional small line under the dish                */
window.OMG_MENU = [
  {
    id: "charcuterie",
    tab:   { fr: "Charcuterie", en: "Charcuterie" },
    title: { fr: "Tant qu'il y a de la lumière…", en: "While there's still light…" },
    sub:   { fr: "Le gras c'est le goût…", en: "Fat is flavour…" },
    items: [
      { fr: "Un aperçu de tout", en: "A taste of everything", price: 22.90 },
      { fr: "Saucisson de Raucoules", en: "Raucoules saucisson", price: 9.80 },
      { fr: "Saucisse sèche de Raucoules", en: "Raucoules dry sausage", price: 9.80 },
      { fr: "Chorizo Bellota", en: "Bellota chorizo", price: 12.90 },
      { fr: "Cecina de bœuf", en: "Cecina (cured beef)", price: 14.90 },
      { fr: "Terrine du moment", en: "Terrine of the moment", price: 13.90 },
      { fr: "Jambon", en: "Cured ham", price: 13.60 },
      { fr: "Rillettes, pickles de courgettes au curry", en: "Rillettes, curried courgette pickles", price: 10.70 }
    ]
  },
  {
    id: "croques",
    tab:   { fr: "Croques", en: "Croques" },
    title: { fr: "De 12 h à 19 h", en: "From 12pm to 7pm" },
    sub:   { fr: "Croques et sandwichs servis avec salade, rattes aux herbes et fruit frais", en: "Croques and sandwiches served with salad, herbed ratte potatoes and fresh fruit" },
    items: [
      { fr: "Croque comté AOP, jambon sec", en: "Croque with AOP Comté & cured ham", price: 17.80 },
      { fr: "Croque comté AOP, chèvre, pomme, noisette", en: "Croque with AOP Comté, goat's cheese, apple & hazelnut", price: 17.80 },
      { fr: "Sandwich jambon blanc Prince de Paris, œuf mimosa", en: "Prince de Paris ham sandwich, egg mimosa", price: 17.80 }
    ]
  },
  {
    id: "fromages",
    tab:   { fr: "Fromages", en: "Cheese" },
    title: { fr: "Fromages du moment", en: "Cheeses of the moment" },
    sub:   { fr: "Et pour les gourmands, La Totale…", en: "And for the greedy, La Totale…" },
    items: [
      { fr: "La pièce", en: "Per piece", price: 8.00 },
      { fr: "L'assortiment, 6 variétés", en: "Selection of 6 cheeses", price: 18.70 },
      { fr: "La Totale — charcuterie et fromage", en: "La Totale — charcuterie & cheese", price: 28.80, star: true }
    ]
  },
  {
    id: "entrees",
    tab:   { fr: "Entrées", en: "Starters" },
    title: { fr: "Au déjeuner et au dîner…", en: "At lunch and dinner…" },
    sub:   { fr: "Pour commencer", en: "To begin" },
    items: [
      { fr: "Œufs mayo bio en mode Général", en: "Organic egg mayonnaise, Général style", price: 9.00 },
      { fr: "Chou-fleur rôti, grenobloise, anguille fumée", en: "Roast cauliflower, grenobloise, smoked eel", price: 15.40 },
      { fr: "Petits supions à l'ail", en: "Baby squid with garlic", price: 13.20 },
      { fr: "Girolles à la crème, jaune d'œuf cru, chips de lard", en: "Creamed girolles, raw egg yolk, bacon crisps", price: 15.90 },
      { fr: "Oreiller de la belle Aurore", en: "Oreiller de la belle Aurore (pâté en croûte)", price: 20.00 }
    ]
  },
  {
    id: "plats",
    tab:   { fr: "Plats", en: "Mains" },
    title: { fr: "Au déjeuner et au dîner…", en: "At lunch and dinner…" },
    sub:   { fr: "Les plats", en: "Main courses" },
    items: [
      { fr: "Poitrine de bœuf normande confite, purée crémeuse aux herbes, jus aux shiitakés", en: "Slow-cooked Normandy beef brisket, creamy herb mash, shiitake jus", price: 29.90 },
      { fr: "Pièce à partager", en: "Sharing cut", price: null,
        note: { fr: "à demander à kikivoussert, pour le prix aussi !", en: "ask whoever's serving you — for the price too!" } },
      { fr: "Cassoulet Co-Nard pour ne plus avoir faim", en: "Co-Nard cassoulet — you won't be hungry again", price: 35.00,
        note: { fr: "Confit du Sud-Ouest, saucisse de canard, poitrine fumée, cervelas", en: "South-West duck confit, duck sausage, smoked pork belly, cervelas" } },
      { fr: "Pavé de veau Coopérative Axuria du Pays basque, crème pleine de verdure", en: "Axuria Cooperative Basque veal steak, herb-packed cream", price: 28.00 },
      { fr: "Soupe de pois cassés jaunes, falafel, tzatziki… pik", en: "Yellow split pea soup, falafel, tzatziki… pik", price: 17.90 }
    ]
  },
  {
    id: "desserts",
    tab:   { fr: "Desserts", en: "Desserts" },
    title: { fr: "Pour finir en douceur", en: "To finish sweetly" },
    sub:   { fr: "Les desserts", en: "Desserts" },
    items: [
      { fr: "Pavlova aux fruits du moment", en: "Pavlova with seasonal fruit", price: 11.20 },
      { fr: "Baba au rhum de votre choix", en: "Rum baba, rum of your choice", price: 12.50,
        note: { fr: "pour 2, c'est bien", en: "for 2 is good" } },
      { fr: "Crème caramel-gingembre à la fève tonka — pour moi tout seul", en: "Ginger caramel custard with tonka bean — all for me", price: 10.50 },
      { fr: "Crème caramel-gingembre à la fève tonka — pour nous", en: "Ginger caramel custard with tonka bean — for us", price: 17.80 },
      { fr: "Profiterole au chocolat Valrhona", en: "Valrhona chocolate profiterole", price: 11.00 },
      { fr: "Sorbets et glaces, Compagnie des desserts — la boule", en: "Sorbets & ice creams, Compagnie des desserts — per scoop", price: 3.50 }
    ]
  }
];

/* ---------- photo gallery ----------
   Drop a photo named images/<img>.jpg and it replaces the drawing.
   colors = palette for the illustrated placeholder plate.         */
window.OMG_PLATES = [
  { img: "oeufs-mayo",     fr: "Œufs mayo bio en mode Général", en: "Organic egg mayonnaise, Général style", colors: ["#f7e7a8", "#f3c53d", "#fffaf0"] },
  { img: "chou-fleur",     fr: "Chou-fleur rôti, grenobloise, anguille fumée", en: "Roast cauliflower, grenobloise, smoked eel", colors: ["#efe2c4", "#b88a4a", "#6d7d3a"] },
  { img: "supions",        fr: "Petits supions à l'ail", en: "Baby squid with garlic", colors: ["#f1d9c0", "#c98b5a", "#4e7a3c"] },
  { img: "girolles",       fr: "Girolles à la crème, jaune d'œuf, chips de lard", en: "Creamed girolles, egg yolk, bacon crisps", colors: ["#e9a83b", "#f5e2b8", "#9b4a2b"] },
  { img: "poitrine-boeuf", fr: "Poitrine de bœuf normande confite", en: "Slow-cooked Normandy beef brisket", colors: ["#5e2a1d", "#f1e6cc", "#3f5f2e"] },
  { img: "cassoulet",      fr: "Cassoulet Co-Nard", en: "Co-Nard cassoulet", colors: ["#c68a4b", "#efd9a9", "#7a3a22"] },
  { img: "pave-veau",      fr: "Pavé de veau du Pays basque", en: "Basque veal steak", colors: ["#b9775a", "#dfe8c6", "#4f7a32"] },
  { img: "croque-comte",   fr: "Croque comté AOP, jambon sec", en: "Comté & cured ham croque", colors: ["#d9a14e", "#f3dd9a", "#7d9a4a"] },
  { img: "la-totale",      fr: "La Totale charcuterie & fromage", en: "La Totale charcuterie & cheese", colors: ["#a8353a", "#f2d98d", "#e8c9a4"] },
  { img: "pavlova",        fr: "Pavlova aux fruits du moment", en: "Seasonal fruit pavlova", colors: ["#fffaf2", "#d6334b", "#f39c3c"] },
  { img: "baba-rhum",      fr: "Baba au rhum", en: "Rum baba", colors: ["#c9822f", "#fff6e3", "#8a4b17"] },
  { img: "profiterole",    fr: "Profiterole au chocolat Valrhona", en: "Valrhona chocolate profiterole", colors: ["#e8c28c", "#3b1f14", "#fff6e6"] }
];

Object.assign(OMG_I18N.fr, {
  "pv.navArdoise": "L'ardoise",
  "pv.ardoiseTitle": "Ce midi à l'ardoise", "pv.ardoiseAsk": "Le reste ? Demandez à kikivoussert.",
  "pv.ardoiseNote": "Exemple avec des plats de leur carte — l'équipe changerait l'ardoise chaque jour en 30 secondes.",
  "pv.mKicker": "La brasserie", "pv.mTitle": "De 7h30 <em>à 23h</em>",
  "pv.m1": "La brasserie ouvre. Terrasse et Wi-Fi.", "pv.m2": "Le restaurant : la carte et l'ardoise du jour.", "pv.m3": "Le dîner. La brasserie reste ouverte jusqu'à 23h.",
  "pv.rKicker": "Ils en parlent", "pv.rTitle": "Ce qu'en disent <em>les clients</em>",
  "pv.rSlot": "Leurs mots valent mieux que les nôtres : retrouvez les avis de nos clients sur Tripadvisor.",
  "pv.photoDue": "Photo du restaurant à venir"
});
Object.assign(OMG_I18N.en, {
  "pv.navArdoise": "The chalkboard",
  "pv.ardoiseTitle": "On the board today", "pv.ardoiseAsk": "Anything else? Ask whoever's serving you.",
  "pv.ardoiseNote": "Example using dishes from their menu — the team would change the board daily in 30 seconds.",
  "pv.mKicker": "The brasserie", "pv.mTitle": "From 7:30am <em>to 11pm</em>",
  "pv.m1": "The brasserie opens. Terrace and Wi-Fi.", "pv.m2": "The restaurant: the menu and today's board.", "pv.m3": "Dinner. The brasserie stays open until 11pm.",
  "pv.rKicker": "Word of mouth", "pv.rTitle": "What guests <em>say</em>",
  "pv.rSlot": "Their words beat ours: read what our guests say on Tripadvisor.",
  "pv.photoDue": "Restaurant photo to come"
});
