// Données du circuit d'Abou Dhabi 2022
const abudhabiData = {
    laps: 58,
    turns: 16,
    length: "5.281 km",
    qualifyingTime: "1 min 23 s 824 (Max Verstappen)",
    raceTime: "1 min 28 s 391 (Lando Norris)",
    winner: "Max Verstappen",
    winnerTime: "1 h 27 min 23 s 824",
    avgSpeedRace: "209,319 km/h",
    winningTeam: "Redbull",
    trackImage: "../../image/gif/abudhabi.gif" // Image du tracé
};

// Fonction pour afficher les données
function displayAbudhabiData() {
    document.getElementById('laps').textContent = abudhabiData.laps;
    document.getElementById('turns').textContent = abudhabiData.turns;
    document.getElementById('length').textContent = abudhabiData.length;
    document.getElementById('qualifying').textContent = abudhabiData.qualifyingTime;
    document.getElementById('race-time').textContent = abudhabiData.raceTime;
    document.getElementById('winner').textContent = abudhabiData.winner;
    document.getElementById('winner-time').textContent = abudhabiData.winnerTime;
    document.getElementById('avg-speed-race').textContent = abudhabiData.avgSpeedRace;
    document.getElementById('winning-team').textContent = abudhabiData.winningTeam;

    // Mise à jour de l'image du tracé
    const trackImage = document.querySelector(".track-img");
    trackImage.src = abudhabiData.trackImage;
}

// Exécuter la fonction pour afficher les données dès que le script est chargé
displayAbudhabiData();
