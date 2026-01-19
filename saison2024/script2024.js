// Liste des courses avec leurs images et drapeaux
const races = [
    { number: 1, name: "Bahreïn", image: "../image/gif/bahrein.gif", flag: "../image/drapeau/drapeau_bahrein.png", date: "30 au 2 Mars 2024", circuit: "Sahkir", country: "Bahreïn" ,link: "data2024/bahrein2024data.html"},
    { number: 2, name: "Arabie Saoudite", image: "../image/gif/djeddah.gif", flag: "../image/drapeau/drapeau_djeddah.svg", date: "7 au 9 mars 2024", circuit: "Djeddah", country: "Arabie Saoudite" ,link: "data2024/djeddah2024data.html" },
    { number: 3, name: "Australie", image: "../image/gif/australie.gif", flag: "../image/drapeau/drapeau_australie.png", date: "22 au 24 Mars 2024", circuit: "Albert park", country: "Australie" ,link: "data2024/australie2024data.html" },
    { number: 4, name: "Japon", image: "../image/gif/japon.gif", flag: "../image/drapeau/drapeau_japon.png", date: "5 au 7 Avril 2024", circuit: "Suzuka", country: "Japon" ,link: "data2024/japon2024data.html"},
    { number: 5, name: "Chine", image: "../image/gif/chine.gif", flag: "../image/drapeau/drapeau_chine.png", date: "19 au 21 Avril 2024", circuit: "Circuit international de Shanghai", country: "Chine" ,link: "data2024/chine2024data.html"},
    { number: 6, name: "Miami", image: "../image/gif/miami.gif", flag: "../image/drapeau/drapeau_miami.png", date: "3 au 5 Mai 2024", circuit: "Miami International Autodrome", country: "Miami" ,link: "data2024/miami2024data.html"},
    { number: 7, name: "Emilie-romagne", image: "../image/gif/emilie_romagne.gif", flag: "../image/drapeau/drapeau_italie.png", date: "17 au 19 Mai 2024", circuit: "Autodromo Enzo e Dino Ferrari", country: "Italie" ,link: "data2024/emilieromagne2024data.html"},
    { number: 8, name: "Monaco", image: "../image/gif/monaco.gif", flag: "../image/drapeau/drapeau_monaco.png", date: "24 au 26 Mai 2024", circuit: "Circuit de Monaco", country: "Monaco" ,link: "data2024/monaco2024data.html"},
    { number: 9, name: "Canada", image: "../image/gif/canada.gif", flag: "../image/drapeau/drapeau_canada.png", date: "7 au 9 Juin 2024", circuit: "Circuit Gilles-Villeneuve", country: "Canada" ,link: "data2024/canada2024data.html"},
    { number: 10, name: "Espagne", image: "../image/gif/barcelone.gif", flag: "../image/drapeau/drapeau_espagne.png", date: "21 au 23 Juin 2024", circuit: "Circuit de Barcelona-Catalunya", country: "Espagne" ,link: "data2024/espagne2024data.html"},
    { number: 11, name: "Autriche", image: "../image/gif/autriche.gif", flag: "../image/drapeau/drapeau_autriche.png", date: "28 au 30 Juin 2024", circuit: "Circuit de Spielberg", country: "Autriche" ,link: "data2024/autriche2024data.html"},
    { number: 12, name: "Grande-Bretagne", image: "../image/gif/silverstone.gif", flag: "../image/drapeau/drapeau_angleterre.png", date: "5 au 7 Juillet 2024", circuit: "Circuit de Silverstone", country: "Angleterre" ,link: "data2024/silverstone2024data.html"},
    { number: 13, name: "Hongrie", image: "../image/gif/hongrie.gif", flag: "../image/drapeau/drapeau_hongrie.png", date: "19 au 21 Juillet 2024", circuit: "Hungaroring", country: "Hongrie" ,link: "data2024/hongrie2024data.html"},
    { number: 14, name: "Belgique", image: "../image/gif/belgique.gif", flag: "../image/drapeau/drapeau_belgique.png", date: "26 au 28 Juillet 2024", circuit: "Circuit de Spa-Francorchamps", country: "Belgique" ,link: "data2024/belgique2024data.html"},
    { number: 15, name: "Pays-Bas", image: "../image/gif/pays-bas.gif", flag: "../image/drapeau/drapeau_pays-bas.png", date: "23 au 25 Aout 2024", circuit: "Circuit de Zandvoort", country: "Pays-Bas" ,link: "data2024/pays-bas2024data.html"},
    { number: 16, name: "Monza", image: "../image/gif/monza.gif", flag: "../image/drapeau/drapeau_italie.png", date: "30 au 1 Septembre 2024", circuit: "Autodromo Nazionale di Monza", country: "Italie" ,link: "data2024/monza2024data.html"},
    { number: 17, name: "Azerbaïdjan", image: "../image/gif/baku.gif", flag: "../image/drapeau/drapeau_azerbaidjan.png", date: "13 au 15 Septembre 2024", circuit: "Circuit urbain de Bakou", country: "Azerbaïdjan" ,link: "data2024/baku2024data.html"},
    { number: 18, name: "Singapour", image: "../image/gif/singapour.gif", flag: "../image/drapeau/drapeau_singapour.png", date: "20 au 22 Septembre 2024", circuit: "Circuit urbain de Singapour", country: "Singapour" ,link: "data2024/singapour2024data.html"},
    { number: 19, name: "Etats-Unis", image: "../image/gif/austin.gif", flag: "../image/drapeau/drapeau_miami.png", date: "18 au 20 Octobre 2024", circuit: "Circuit des Amériques", country: "Etats-Unis" ,link: "data2024/austin2024data.html"},
    { number: 20, name: "Mexique", image: "../image/gif/mexique.gif", flag: "../image/drapeau/drapeau_mexique.png", date: "25 au 27 Octobre 2024", circuit: "Autódromo Hermanos Rodríguez", country: "Mexique" ,link: "data2024/mexique2024data.html"},
    { number: 21, name: "Brésil", image: "../image/gif/brésil.gif", flag: "../image/drapeau/drapeau_brésil.png", date: "1 au 3 Novembre 2024", circuit: "Autodromo José Carlos Pace", country: "Brésil" ,link: "data2024/brésil2024data.html"},
    { number: 22, name: "Las Vegas", image: "../image/gif/lasvegas.gif", flag: "../image/drapeau/drapeau_miami.png", date: "22 au 24 Novembre 2024", circuit: "Las Vegas Street Circuit", country: "Las Vegas" ,link:"data2024/lasvegas2024data.html"},
    { number: 23, name: "Qatar", image: "../image/gif/qatar.gif", flag: "../image/drapeau/drapeau_qatar.png", date: "30 au 1 Décembre 2024", circuit: "Circuit international de Lusail", country: "Qatar" ,link:"data2024/qatar2024data.html"},
    { number: 24, name: "Abu Dhabi", image: "../image/gif/abudhabi.gif", flag: "../image/drapeau/drapeau_abudhabi.png", date: "6 au 8 Décembre 2024", circuit: "Yas Marina Circuit", country: "Abu Dhabi" ,link:"data2024/abudhabi2024data.html"},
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