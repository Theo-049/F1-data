// Liste des courses avec leurs images et drapeaux
const races = [
    { number: 1, name: "Bahreïn", image: "../image/gif/bahrein.gif", flag: "../image/drapeau/drapeau_bahrein.png", date: "3 au 5 Mars 2023", circuit: "Sahkir", country: "Bahreïn" ,link: "data2023/bahrein2023data.html"},
    { number: 2, name: "Arabie Saoudite", image: "../image/gif/djeddah.gif", flag: "../image/drapeau/drapeau_djeddah.svg", date: "17 au 19 mars 2023", circuit: "Djeddah", country: "Arabie Saoudite" ,link: "data2023/djeddah2023data.html" },
    { number: 3, name: "Australie", image: "../image/gif/australie.gif", flag: "../image/drapeau/drapeau_australie.png", date: "31 au 2 Avil 2023", circuit: "Albert park", country: "Australie" ,link: "data2023/australie2023data.html" },
    { number: 4, name: "Azerbaïdjan", image: "../image/gif/baku.gif", flag: "../image/drapeau/drapeau_azerbaidjan.png", date: "28 au 30 Avril 2023", circuit: "Circuit urbain de Bakou", country: "Azerbaïdjan" ,link: "data2023/baku2023data.html"},
    { number: 5, name: "Miami", image: "../image/gif/miami.gif", flag: "../image/drapeau/drapeau_miami.png", date: "5 au 7 Mai 2023", circuit: "Miami International Autodrome", country: "Miami" ,link: "data2023/miami2023data.html"},
    { number: 6, name: "Emilie-romagne", image: "../image/gif/emilie_romagne.gif", flag: "../image/drapeau/drapeau_italie.png", date: "Annulé", circuit: "Autodromo Enzo e Dino Ferrari", country: "Italie" ,link: "data2023/emilieromagne2023data.html"},
    { number: 7, name: "Monaco", image: "../image/gif/monaco.gif", flag: "../image/drapeau/drapeau_monaco.png", date: "26 au 28 Mai 2023", circuit: "Circuit de Monaco", country: "Monaco" ,link: "data2023/monaco2023data.html"},
    { number: 8, name: "Espagne", image: "../image/gif/barcelone.gif", flag: "../image/drapeau/drapeau_espagne.png", date: "2 au 4 Juin 2023", circuit: "Circuit de Barcelona-Catalunya", country: "Espagne" ,link: "data2023/espagne2023data.html"},
    { number: 9, name: "Canada", image: "../image/gif/canada.gif", flag: "../image/drapeau/drapeau_canada.png", date: "7 au 9 Juin 2023", circuit: "Circuit Gilles-Villeneuve", country: "Canada" ,link: "data2023/canada2023data.html"},
    { number: 10, name: "Autriche", image: "../image/gif/autriche.gif", flag: "../image/drapeau/drapeau_autriche.png", date: "30 au 2 Juillet 2023", circuit: "Circuit de Spielberg", country: "Autriche" ,link: "data2023/autriche2023data.html"},
    { number: 11, name: "Grande-Bretagne", image: "../image/gif/silverstone.gif", flag: "../image/drapeau/drapeau_angleterre.png", date: "7 au 9 Juillet 2023", circuit: "Circuit de Silverstone", country: "Angleterre" ,link: "data2023/silverstone2023data.html"},
    { number: 12, name: "Hongrie", image: "../image/gif/hongrie.gif", flag: "../image/drapeau/drapeau_hongrie.png", date: "21 au 23 Juillet 2023", circuit: "Hungaroring", country: "Hongrie" ,link: "data2023/hongrie2023data.html"},
    { number: 13, name: "Belgique", image: "../image/gif/belgique.gif", flag: "../image/drapeau/drapeau_belgique.png", date: "28 au 30 Juillet 2023", circuit: "Circuit de Spa-Francorchamps", country: "Belgique" ,link: "data2023/belgique2023data.html"},
    { number: 14, name: "Pays-Bas", image: "../image/gif/pays-bas.gif", flag: "../image/drapeau/drapeau_pays-bas.png", date: "25 au 27 Aout 2023", circuit: "Circuit de Zandvoort", country: "Pays-Bas" ,link: "data2023/pays-bas2023data.html"},
    { number: 15, name: "Monza", image: "../image/gif/monza.gif", flag: "../../image/drapeau/drapeau_italie.png", date: "1 au 3 Septembre 2023", circuit: "Autodromo Nazionale di Monza", country: "Italie" ,link: "data2023/monza2023data.html"},
    { number: 16, name: "Singapour", image: "../image/gif/singapour.gif", flag: "../image/drapeau/drapeau_singapour.png", date: "15 au 17 Septembre 2023", circuit: "Circuit urbain de Singapour", country: "Singapour" ,link: "data2023/singapour2023data.html"},
    { number: 17, name: "Japon", image: "../image/gif/japon.gif", flag: "../image/drapeau/drapeau_japon.png", date: "22 au 24 Septembre 2023", circuit: "Suzuka", country: "Japon" ,link: "data2023/japon2023data.html"},
    { number: 18, name: "Qatar", image: "../image/gif/qatar.gif", flag: "../image/drapeau/drapeau_qatar.png", date: "6 au 8 Octobre 2023", circuit: "Circuit international de Lusail", country: "Qatar" ,link:"data2023/qatar2023data.html"},
    { number: 19, name: "Etats-Unis", image: "../image/gif/austin.gif", flag: "../image/drapeau/drapeau_miami.png", date: "20 au 22 Octobre 2023", circuit: "Circuit des Amériques", country: "Etats-Unis" ,link: "data2023/austin2023data.html"},
    { number: 20, name: "Mexique", image: "../image/gif/mexique.gif", flag: "../image/drapeau/drapeau_mexique.png", date: "27 au 29 Octobre 2023", circuit: "Autódromo Hermanos Rodríguez", country: "Mexique" ,link: "data2023/mexique2023data.html"},
    { number: 21, name: "Brésil", image: "../image/gif/brésil.gif", flag: "../image/drapeau/drapeau_brésil.png", date: "3 au 5 Novembre 2023", circuit: "Autodromo José Carlos Pace", country: "Brésil" ,link: "data2023/brésil2023data.html"},
    { number: 22, name: "Las Vegas", image: "../image/gif/lasvegas.gif", flag: "../image/drapeau/drapeau_miami.png", date: "17 au 19 Novembre 2023", circuit: "Las Vegas Street Circuit", country: "Las Vegas" ,link:"data2023/lasvegas2023data.html"},
    { number: 23, name: "Abu Dhabi", image: "../image/gif/abudhabi.gif", flag: "../image/drapeau/drapeau_abudhabi.png", date: "24 au 26 Novembre 2023", circuit: "Yas Marina Circuit", country: "Abu Dhabi" ,link:"data2023/abudhabi2023data.html"},
];

// Fonction pour créer et ajouter les courses au calendrier
const calendarSection = document.querySelector('.calendar');

// Filtrer les courses jusqu'à la 24ème uniquement
races.forEach(race => {
    const raceDiv = document.createElement('div');
    raceDiv.className = 'race';

    // Créer un lien autour de chaque carte de course
    const raceLink = document.createElement('a');
    raceLink.href = race.link;
    raceLink.classList.add('race-link'); // Optionnel : Ajoutez une classe pour le style

    // Créer le contenu de la carte de course
    raceDiv.innerHTML = `
        <div class="race-header">
            <img src="${race.flag}" alt="Drapeau de ${race.name}" class="race-flag">
            <span class="race-round">Round ${race.number}</span>
        </div>
        <img src="${race.image}" alt="Circuit de ${race.name}" class="race-image">
        <div class="race-details">
            <p class="race-date">${race.date}</p>
            <p class="race-circuit-title">${race.country}</p>
            <p class="race-circuit-subtitle">${race.circuit}</p>
        </div>
    `;

    // Ajoutez la carte de course dans le lien
    raceLink.appendChild(raceDiv);
    calendarSection.appendChild(raceLink);
});