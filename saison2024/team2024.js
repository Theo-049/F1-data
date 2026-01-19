// Liste des écuries avec leurs images, informations et scores réels pour la saison 2024
const teams = [
    { name: "McLaren", logo: "../image/logos/mclaren.png", country: "Royaume-Uni", link: "team2024/mclaren2024.html", car: "../image/car2024/mclaren2024.png", points: 666 },
    { name: "Ferrari", logo: "../image/logos/ferrari.png", country: "Italie", link: "team2024/ferrari2024.html", car: "../image/car2024/ferrari2024.png", points: 652 },
    { name: "Red Bull Racing", logo: "../image/logos/redbull.png", country: "Autriche", link: "team2024/redbull2024.html", car: "../image/car2024/redbull2024.png", points: 589 },
    { name: "Mercedes", logo: "../image/logos/mercedes.png", country: "Allemagne", link: "team2024/mercedes2024.html", car: "../image/car2024/mercedes2024.png", points: 468 },
    { name: "Aston Martin", logo: "../image/logos/aston.png", country: "Royaume-Uni", link: "team2024/astonmartin2024.html", car: "../image/car2024/astonmartin2024.png", points: 94 },
    { name: "Alpine", logo: "../image/logos/alpine.png", country: "France", link: "team2024/alpine2024.html", car: "../image/car2024/alpine2024.png", points: 65 },
    { name: "Haas", logo: "../image/logos/haas.svg", country: "États-Unis", link: "team2024/haas2024.html", car: "../image/car2024/haas2024.png", points: 58 },
    { name: "Racing Bulls", logo: "../image/logos/rb.png", country: "Italie", link: "team2024/rb2024.html", car: "../image/car2024/rb2024.png", points: 46 },
    { name: "Williams", logo: "../image/logos/williams.png", country: "Royaume-Uni", link: "team2024/williams2024.html", car: "../image/car2024/williams2024.png", points: 17 },
    { name: "Kick Sauber", logo: "../image/logos/stake.png", country: "Suisse", link: "team2024/kicksauber2024.html", car: "../image/car2024/kick2024.png", points: 4 },
];

// Exemple pour afficher dynamiquement le tableau des écuries
const teamsSection = document.querySelector('.teams');

teams.forEach((team, index) => {
    const teamRow = document.createElement('div');
    teamRow.className = 'team-row';

    // Assignation des couleurs pour les trois premières positions
    if (index === 0) teamRow.classList.add('first-place'); // McLaren - Gold
    else if (index === 1) teamRow.classList.add('second-place'); // Ferrari - Silver
    else if (index === 2) teamRow.classList.add('third-place'); // Red Bull - Bronze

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
