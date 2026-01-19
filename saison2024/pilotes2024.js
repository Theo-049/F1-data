const drivers = [
    { name: "Max Verstappen", team: "Red Bull", points: 437, country: "Pays-Bas", flag: "../image/drapeau/drapeau_pays-bas.png", photo: "../image/drivers/verstappen.png", teamLogo: "../image/logos/redbull.png" },
    { name: "Lando Norris", team: "McLaren", points: 374, country: "Royaume-Uni", flag: "../image/drapeau/drapeau_angleterre.png", photo: "../image/drivers/norris.png", teamLogo: "../image/logos/mclaren.png" },
    { name: "Charles Leclerc", team: "Ferrari", points: 356, country: "Monaco", flag: "../image/drapeau/drapeau_monaco.png", photo: "../image/drivers/leclerc.png", teamLogo: "../image/logos/ferrari.png" },
    { name: "Oscar Piastri", team: "McLaren", points: 292, country: "Australie", flag: "../image/drapeau/drapeau_australie.png", photo: "../image/drivers/piastri.png", teamLogo: "../image/logos/mclaren.png" },
    { name: "Carlos Sainz Jr", team: "Ferrari", points: 290, country: "Espagne", flag: "../image/drapeau/drapeau_espagne.png", photo: "../image/drivers/sainz.png", teamLogo: "../image/logos/ferrari.png" },
    { name: "George Russell", team: "Mercedes", points: 245, country: "Royaume-Uni", flag: "../image/drapeau/drapeau_angleterre.png", photo: "../image/drivers/russell.webp", teamLogo: "../image/logos/mercedes.png" },
    { name: "Lewis Hamilton", team: "Mercedes", points: 223, country: "Royaume-Uni", flag: "../image/drapeau/drapeau_angleterre.png", photo: "../image/drivers/hamilton.webp", teamLogo: "../image/logos/mercedes.png" },
    { name: "Sergio Pérez", team: "Red Bull", points: 152, country: "Mexique", flag: "../image/drapeau/drapeau_mexique.png", photo: "../image/drivers/perez.png", teamLogo: "../image/logos/redbull.png" },
    { name: "Fernando Alonso", team: "Aston Martin", points: 70, country: "Espagne", flag: "../image/drapeau/drapeau_espagne.png", photo: "../image/drivers/alonso.png", teamLogo: "../image/logos/aston.png" },
    { name: "Pierre Gasly", team: "Alpine", points: 42, country: "France", flag: "../image/drapeau/drapeau_france.png", photo: "../image/drivers/gasly.png", teamLogo: "../image/logos/alpine.png" },
    { name: "Nico Hülkenberg", team: "Haas", points: 41, country: "Allemagne", flag: "../image/drapeau/drapeau_allemagne.png", photo: "../image/drivers/hulkenberg.png", teamLogo: "../image/logos/haas.svg" },
    { name: "Yuki Tsunoda", team: "RB", points: 30, country: "Japon", flag: "../image/drapeau/drapeau_japon.png", photo: "../image/drivers/tsunoda.png", teamLogo: "../image/logos/rb.png" },
    { name: "Lance Stroll", team: "Aston Martin", points: 24, country: "Canada", flag: "../image/drapeau/drapeau_canada.png", photo: "../image/drivers/stroll.png", teamLogo: "../image/logos/aston.png" },
    { name: "Esteban Ocon", team: "Alpine", points: 23, country: "France", flag: "../image/drapeau/drapeau_france.png", photo: "../image/drivers/ocon.avif", teamLogo: "../image/logos/alpine.png" },
    { name: "Kevin Magnussen", team: "Haas", points: 16, country: "Danemark", flag: "../image/drapeau/drapeau_danemark.png", photo: "../image/drivers/magnussen.png", teamLogo: "../image/logos/haas.svg" },
    { name: "Alex Albon", team: "Williams", points: 12, country: "Thaïlande", flag: "../image/drapeau/drapeau_thailande.png", photo: "../image/drivers/albon.png", teamLogo: "../image/logos/williams.png" },
    { name: "Daniel Ricciardo", team: "RB", points: 12, country: "Australie", flag: "../image/drapeau/drapeau_australie.png", photo: "../image/drivers/ricciardo.png", teamLogo: "../image/logos/rb.png" },
    { name: "Olli Bearman", team: "Haas", points: 7, country: "Royaume-Uni", flag: "../image/drapeau/drapeau_angleterre.png", photo: "../image/drivers/bearman.png", teamLogo: "../image/logos/haas.svg" },
    { name: "Franco Colapinto", team: "McLaren", points: 5, country: "Argentine", flag: "../image/drapeau/argentine.png", photo: "../image/drivers/colapinto.png", teamLogo: "../image/logos/mclaren.png" },
    { name: "Zhou Guanyu", team: "Stake", points: 4, country: "Chine", flag: "../image/drapeau/drapeau_chine.png", photo: "../image/drivers/zhou.png", teamLogo: "../image/logos/stake.png" },
    { name: "Liam Lawson", team: "RB", points: 4, country: "Nouvelle-Zélande", flag: "../image/drapeau/drapeau_nz.svg", photo: "../image/drivers/lawson.png", teamLogo: "../image/logos/rb.png" },
    { name: "Valtteri Bottas", team: "Stake", points: 0, country: "Finlande", flag: "../image/drapeau/drapeau_finlande.png", photo: "../image/drivers/bottas.png", teamLogo: "../image/logos/stake.png" },
    { name: "Logan Sargeant", team: "Williams", points: 0, country: "États-Unis", flag: "../image/drapeau/drapeau_us.png", photo: "../image/drivers/sargeant.png", teamLogo: "../image/logos/williams.png" },
    { name: "Jack Doohan", team: "Alpine", points: 0, country: "Australie", flag: "../image/drapeau/drapeau_australie.png", photo: "../image/drivers/doohan.png", teamLogo: "../image/logos/alpine.png" }
];

// Exemple pour afficher dynamiquement le tableau des pilotes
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
    }, index * 100);

    driversSection.appendChild(driverRow);
});
