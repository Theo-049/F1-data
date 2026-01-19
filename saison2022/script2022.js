// Liste des courses avec leurs images et drapeaux
const races = [
    { number: 1, name: "Bahreïn", image: "../image/gif/bahrein.gif", flag: "../image/drapeau/drapeau_bahrein.png", date: "18 au 20 Mars 2022", circuit: "Sahkir", country: "Bahreïn" ,link: "data2022/bahrein2022data.html"},
    { number: 2, name: "Arabie Saoudite", image: "../image/gif/djeddah.gif", flag: "../image/drapeau/drapeau_djeddah.svg", date: "25 au 27 mars 2022", circuit: "Djeddah", country: "Arabie Saoudite" ,link: "data2022/djeddah2022data.html" },
    { number: 3, name: "Australie", image: "../image/gif/australie.gif", flag: "../image/drapeau/drapeau_australie.png", date: "8 au 10 Avil 2022", circuit: "Albert park", country: "Australie" ,link: "data2022/australie2022data.html" },
    { number: 4, name: "Emilie-romagne", image: "../image/gif/emilie_romagne.gif", flag: "../image/drapeau/drapeau_italie.png", date: "22 au 24 Avril 2022", circuit: "Autodromo Enzo e Dino Ferrari", country: "Italie" ,link: "data2022/emilieromagne2022data.html"},
    { number: 5, name: "Miami", image: "../image/gif/miami.gif", flag: "../image/drapeau/drapeau_miami.png", date: "6 au 8 Mai 2022", circuit: "Miami International Autodrome", country: "Miami" ,link: "data2022/miami2022data.html"},
    { number: 6, name: "Espagne", image: "../image/gif/barcelone.gif", flag: "../image/drapeau/drapeau_espagne.png", date: "20 au 22 Mai 2022", circuit: "Circuit de Barcelona-Catalunya", country: "Espagne" ,link: "data2022/espagne2022data.html"},
    { number: 7, name: "Monaco", image: "../image/gif/monaco.gif", flag: "../image/drapeau/drapeau_monaco.png", date: "27 au 29 Mai 2022", circuit: "Circuit de Monaco", country: "Monaco" ,link: "data2022/monaco2022data.html"},
    { number: 8, name: "Azerbaïdjan", image: "../image/gif/baku.gif", flag: "../image/drapeau/drapeau_azerbaidjan.png", date: "10 au 12 Juin 2022", circuit: "Circuit urbain de Bakou", country: "Azerbaïdjan" ,link: "data2022/baku2022data.html"},
    { number: 9, name: "Canada", image: "../image/gif/canada.gif", flag: "../image/drapeau/drapeau_canada.png", date: "17 au 19 Juin 2022", circuit: "Circuit Gilles-Villeneuve", country: "Canada" ,link: "data2022/canada2022data.html"},
    { number: 10, name: "Grande-Bretagne", image: "../image/gif/silverstone.gif", flag: "../image/drapeau/drapeau_angleterre.png", date: "1 au 3 Juillet 2022", circuit: "Circuit de Silverstone", country: "Angleterre" ,link: "data2022/silverstone2022data.html"},
    { number: 11, name: "Autriche", image: "../image/gif/autriche.gif", flag: "../image/drapeau/drapeau_autriche.png", date: "8 au 10 Juillet 2022", circuit: "Circuit de Spielberg", country: "Autriche" ,link: "data2022/autriche2022data.html"},
    { number: 12, name: "France", image: "../image/gif/france.gif", flag: "../image/drapeau/drapeau_france.png", date: "22 au 24 Juillet 2022", circuit: "Circuit du Castellet", country: "France" ,link: "data2022/france2022data.html"},
    { number: 13, name: "Hongrie", image: "../image/gif/hongrie.gif", flag: "../image/drapeau/drapeau_hongrie.png", date: "29 au 31 Juillet 2022", circuit: "Hungaroring", country: "Hongrie" ,link: "data2022/hongrie2022data.html"},
    { number: 14, name: "Belgique", image: "../image/gif/belgique.gif", flag: "../image/drapeau/drapeau_belgique.png", date: "26 au 28 Août 2022", circuit: "Circuit de Spa-Francorchamps", country: "Belgique" ,link: "data2022/belgique2022data.html"},
    { number: 15, name: "Pays-Bas", image: "../image/gif/pays-bas.gif", flag: "../image/drapeau/drapeau_pays-bas.png", date: "2 au 4 Septembre 2022", circuit: "Circuit de Zandvoort", country: "Pays-Bas" ,link: "data2022/pays-bas2022data.html"},
    { number: 16, name: "Monza", image: "../image/gif/monza.gif", flag: "../image/drapeau/drapeau_italie.png", date: "9 au 11 Septembre 2022", circuit: "Autodromo Nazionale di Monza", country: "Italie" ,link: "data2022/monza2022data.html"},
    { number: 17, name: "Singapour", image: "../image/gif/singapour.gif", flag: "../image/drapeau/drapeau_singapour.png", date: "30 au 2 Octobre 2022", circuit: "Circuit urbain de Singapour", country: "Singapour" ,link: "data2022/singapour2022data.html"},
    { number: 18, name: "Japon", image: "../image/gif/japon.gif", flag: "../image/drapeau/drapeau_japon.png", date: "7 au 9 Octobre 2022", circuit: "Suzuka", country: "Japon" ,link: "data2022/japon2022data.html"},
    { number: 19, name: "Etats-Unis", image: "../image/gif/austin.gif", flag: "../image/drapeau/drapeau_miami.png", date: "21 au 23 Octobre 2022", circuit: "Circuit des Amériques", country: "Etats-Unis" ,link: "data2022/austin2022data.html"},
    { number: 20, name: "Mexique", image: "../image/gif/mexique.gif", flag: "../image/drapeau/drapeau_mexique.png", date: "28 au 30 Octobre 2022", circuit: "Autódromo Hermanos Rodríguez", country: "Mexique" ,link: "data2022/mexique2022data.html"},
    { number: 21, name: "Brésil", image: "../image/gif/brésil.gif", flag: "../image/drapeau/drapeau_brésil.png", date: "11 au 13 Novembre 2022", circuit: "Autodromo José Carlos Pace", country: "Brésil" ,link: "data2022/brésil2022data.html"},
    { number: 22, name: "Abu Dhabi", image: "../image/gif/abudhabi.gif", flag: "../image/drapeau/drapeau_abudhabi.png", date: "18 au 20 Novembre 2022", circuit: "Yas Marina Circuit", country: "Abu Dhabi" ,link:"data2022/abudhabi2022data.html"},
];

// Fonction pour créer et ajouter les courses au calendrier
const calendarSection = document.querySelector('.calendar');

// Filtrer les courses jusqu'à la 24ème uniquement
races.filter(race => race.number <= 24).forEach(race => {
    const raceDiv = document.createElement('div');
    raceDiv.className = 'race';

    // Créer un lien autour de chaque carte de course
    const raceLink = document.createElement('a');
    raceLink.href = race.link;  // Remplacer 'url' par 'link'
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

