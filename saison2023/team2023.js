// Liste des écuries avec leurs images, informations et scores réels pour la saison 2023
const teams = [
    { name: "Red Bull Racing", logo: "../image/logos/redbull.png", country: "Autriche", link: "team2023/redbull2023.html", car: "../image/car2023/redbull2023.webp", points: 860 },
    { name: "Mercedes", logo: "../image/logos/mercedes.png", country: "Allemagne", link: "team2023/mercedes2023.html", car: "../image/car2023/mercedes2023.webp", points: 409 },
    { name: "Ferrari", logo: "../image/logos/ferrari.png", country: "Italie", link: "team2023/ferrari2023.html", car: "../image/car2023/ferrari2023.webp", points: 406 },
    { name: "McLaren", logo: "../image/logos/mclaren.png", country: "Royaume-Uni", link: "team2023/mclaren2023.html", car: "../image/car2023/mclaren2023.webp", points: 302 },
    { name: "Aston Martin", logo: "../image/logos/aston.png", country: "Royaume-Uni", link: "team2023/astonmartin2023.html", car: "../image/car2023/astonmartin2023.webp", points: 280 },
    { name: "Alpine", logo: "../image/logos/alpine.png", country: "France", link: "team2023/alpine2023.html", car: "../image/car2023/alpine2023.webp", points: 120 },
    { name: "Williams", logo: "../image/logos/williams.png", country: "Royaume-Uni", link: "team2023/williams2023.html", car: "../image/car2023/williams2023.webp", points: 28 },
    { name: "AlphaTauri", logo: "../image/logos/alphatauri.svg", country: "Italie", link: "team2023/alphatauri2023.html", car: "../image/car2023/alphatauri2023.webp", points: 25 },
    { name: "Alfa Romeo", logo: "../image/logos/alfaromeo.png", country: "Suisse", link: "team2023/alfaromeo2023.html", car: "../image/car2023/alfaromeo2023.webp", points: 16 },
    { name: "Haas", logo: "../image/logos/haas.svg", country: "États-Unis", link: "team2023/haas2023.html", car: "../image/car2023/haas2023.webp", points: 12 },
];

// Exemple pour afficher dynamiquement le tableau des écuries
const teamsSection = document.querySelector('.teams');

teams.forEach((team, index) => {
    const teamRow = document.createElement('div');
    teamRow.className = 'team-row';

    // Assignation des couleurs pour les trois premières positions
    if (index === 0) teamRow.classList.add('first-place');
    else if (index === 1) teamRow.classList.add('second-place');
    else if (index === 2) teamRow.classList.add('third-place');

    teamRow.innerHTML = `
        <div class="team-position">${index + 1}</div>
        <div class="team-details">
            <img src="${team.logo}" alt="Logo de ${team.name}" class="team-logo">
            <span class="team-name">${team.name}</span>
            <img src="${team.car}" alt="Voiture ${team.name}" class="team-car">
        </div>
        <div class="team-points">${team.points}</div>
    `;

    // Ajout d'une animation pour chaque rangée
    setTimeout(() => {
        teamRow.classList.add('appear');
    }, index * 100);

    teamsSection.appendChild(teamRow);
});
