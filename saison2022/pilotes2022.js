// Liste des pilotes avec leurs images, informations, scores réels pour la saison 2022
const drivers = [
    { name: "Max Verstappen", team: "Red Bull", points: 454, country: "Pays-Bas", flag: "../image/drapeau/drapeau_pays-bas.png", photo: "../image/drivers/verstappen.png", teamLogo: "../image/logos/redbull.png" },
    { name: "Charles Leclerc", team: "Ferrari", points: 308, country: "Monaco", flag: "../image/drapeau/drapeau_monaco.png", photo: "../image/drivers/leclerc.png", teamLogo: "../image/logos/ferrari.png" },
    { name: "Sergio Perez", team: "Red Bull", points: 305, country: "Mexique", flag: "../image/drapeau/drapeau_mexique.png", photo: "../image/drivers/perez.png", teamLogo: "../image/logos/redbull.png" },
    { name: "George Russell", team: "Mercedes", points: 275, country: "Royaume-Uni", flag: "../image/drapeau/drapeau_angleterre.png", photo: "../image/drivers/russell.webp", teamLogo: "../image/logos/mercedes.png" },
    { name: "Carlos Sainz", team: "Ferrari", points: 246, country: "Espagne", flag: "../image/drapeau/drapeau_espagne.png", photo: "../image/drivers/sainz.png", teamLogo: "../image/logos/ferrari.png" },
    { name: "Lewis Hamilton", team: "Mercedes", points: 240, country: "Royaume-Uni", flag: "../image/drapeau/drapeau_angleterre.png", photo: "../image/drivers/hamilton.webp", teamLogo: "../image/logos/mercedes.png" },
    { name: "Lando Norris", team: "McLaren", points: 122, country: "Royaume-Uni", flag: "../image/drapeau/drapeau_angleterre.png", photo: "../image/drivers/norris.png", teamLogo: "../image/logos/mclaren.png" },
    { name: "Esteban Ocon", team: "Alpine", points: 92, country: "France", flag: "../image/drapeau/drapeau_france.png", photo: "../image/drivers/ocon.avif", teamLogo: "../image/logos/alpine.png" },
    { name: "Fernando Alonso", team: "Alpine", points: 81, country: "Espagne", flag: "../image/drapeau/drapeau_espagne.png", photo: "../image/drivers/alonso.png", teamLogo: "../image/logos/alpine.png" },
    { name: "Valtteri Bottas", team: "Alfa Romeo", points: 49, country: "Finlande", flag: "../image/drapeau/drapeau_finlande.png", photo: "../image/drivers/bottas.png", teamLogo: "../image/logos/alfaromeo.png" },
    { name: "Sebastian Vettel", team: "Aston Martin", points: 37, country: "Allemagne", flag: "../image/drapeau/drapeau_allemagne.png", photo: "../image/drivers/vettel.png", teamLogo: "../image/logos/aston.png" },
    { name: "Daniel Ricciardo", team: "McLaren", points: 37, country: "Australie", flag: "../image/drapeau/drapeau_australie.png", photo: "../image/drivers/ricciardo.png", teamLogo: "../image/logos/mclaren.png" },
    { name: "Kevin Magnussen", team: "Haas", points: 25, country: "Danemark", flag: "../image/drapeau/drapeau_danemark.png", photo: "../image/drivers/magnussen.png", teamLogo: "../image/logos/haas.svg" },
    { name: "Pierre Gasly", team: "AlphaTauri", points: 23, country: "France", flag: "../image/drapeau/drapeau_france.png", photo: "../image/drivers/gasly.png", teamLogo: "../image/logos/alphatauri.svg" },
    { name: "Lance Stroll", team: "Aston Martin", points: 18, country: "Canada", flag: "../image/drapeau/drapeau_canada.png", photo: "../image/drivers/stroll.png", teamLogo: "../image/logos/aston.png" },
    { name: "Mick Schumacher", team: "Haas", points: 12, country: "Allemagne", flag: "../image/drapeau/drapeau_allemagne.png", photo: "../image/drivers/schumacher.png", teamLogo: "../image/logos/haas.svg" },
    { name: "Yuki Tsunoda", team: "AlphaTauri", points: 12, country: "Japon", flag: "../image/drapeau/drapeau_japon.png", photo: "../image/drivers/tsunoda.png", teamLogo: "../image/logos/alphatauri.svg" },
    { name: "Guanyu Zhou", team: "Alfa Romeo", points: 6, country: "Chine", flag: "../image/drapeau/drapeau_chine.png", photo: "../image/drivers/zhou.png", teamLogo: "../image/logos/alfaromeo.png" },
    { name: "Alex Albon", team: "Williams", points: 4, country: "Thaïlande", flag: "../image/drapeau/drapeau_thailande.png", photo: "../image/drivers/albon.png", teamLogo: "../image/logos/williams.png" },
    { name: "Nyck de Vries", team: "Williams", points: 2, country: "Pays-Bas", flag: "../image/drapeau/drapeau_pays-bas.png", photo: "../image/drivers/devries.png", teamLogo: "../image/logos/williams.png" },
    { name: "Nicholas Latifi", team: "Williams", points: 2, country: "Canada", flag: "../image/drapeau/drapeau_canada.png", photo: "../image/drivers/latifi.png", teamLogo: "../image/logos/williams.png" },
];

const driversSection = document.querySelector('.drivers');

drivers.forEach((driver, index) => {
    const driverRow = document.createElement('div');
    driverRow.className = 'driver-row';

    // Assignation des couleurs pour les trois premières positions
    if (index === 0) driverRow.classList.add('first-place'); // Max Verstappen - Gold
    else if (index === 1) driverRow.classList.add('second-place'); // Charles Leclerc - Silver
    else if (index === 2) driverRow.classList.add('third-place'); // Sergio Perez - Bronze

    driverRow.innerHTML = `
        <div class="driver-position">${index + 1}</div>
        <div class="driver-details">
            <img src="${driver.flag}" alt="Drapeau de ${driver.country}" class="driver-flag">
            <img src="${driver.photo}" alt="Photo de ${driver.name}" class="driver-photo">
            <span class="driver-name">${driver.name}</span>
            <img src="${driver.teamLogo}" alt="Logo de ${driver.team}" class="team-logo">
        </div>
        <div class="driver-points">${driver.points}</div>
    `;

    // Ajout d'une animation pour chaque rangée
    setTimeout(() => {
        driverRow.classList.add('appear');
    }, index * 100); // Délai pour chaque pilote, créant un effet en cascade

    driversSection.appendChild(driverRow);
});

