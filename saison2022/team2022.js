// Liste des écuries avec leurs images, informations et scores réels
const teams = [
    { name: "Red Bull Racing", logo: "../image/logos/redbull.png", country: "Autriche", link: "team2022/redbull2022.html", car: "../image/car2022/redbull2022.webp", points: 759 },
    { name: "Ferrari", logo: "../image/logos/ferrari.png", country: "Italie", link: "team2022/ferrari2022.html", car: "../image/car2022/ferrari2022.webp", points: 554 },
    { name: "Mercedes", logo: "../image/logos/mercedes.png", country: "Allemagne", link: "team2022/mercedes2022.html", car: "../image/car2022/mercedes2022.webp", points: 515 },
    { name: "Alpine", logo: "../image/logos/alpine.png", country: "France", link: "team2022/alpine2022.html", car: "../image/car2022/alpine2022.webp", points: 173 },
    { name: "McLaren", logo: "../image/logos/mclaren.png", country: "Royaume-Uni", link: "team2022/mclaren2022.html", car: "../image/car2022/mclaren2022.webp", points: 159 },
    { name: "Alfa Romeo", logo: "../image/logos/alfaromeo.png", country: "Suisse", link: "team2022/alfaromeo2022.html", car: "../image/car2022/alfa-romeo2022.webp", points: 55 },
    { name: "Aston Martin", logo: "../image/logos/aston.png", country: "Royaume-Uni", link: "team2022/astonmartin2022.html", car: "../image/car2022/aston-martin2022.webp", points: 55 },
    { name: "Haas", logo: "../image/logos/haas.svg", country: "États-Unis", link: "team2022/haas2022.html", car: "../image/car2022/haas2022.webp", points: 37 },
    { name: "AlphaTauri", logo: "../image/logos/alphatauri.svg", country: "Italie", link: "team2022/alphatauri2022.html", car: "../image/car2022/alphatauri2022.webp", points: 35 },
    { name: "Williams", logo: "../image/logos/williams.png", country: "Royaume-Uni", link: "team2022/williams2022.html", car: "../image/car2022/williams2022.webp", points: 8 },
];

// Exemple pour afficher dynamiquement le tableau des écuries
const teamsSection = document.querySelector('.teams');

teams.forEach((team, index) => {
    const teamRow = document.createElement('div');
    teamRow.className = 'team-row';

    // Assignation des couleurs pour les trois premières positions
    if (index === 0) teamRow.classList.add('first-place'); // Red Bull - Gold
    else if (index === 1) teamRow.classList.add('second-place'); // Ferrari - Silver
    else if (index === 2) teamRow.classList.add('third-place'); // Mercedes - Bronze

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
