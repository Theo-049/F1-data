// Données du circuit d'Espagne 2024
const espagneData = {
    laps: 66,
    turns: 16,
    length: "4.657 km",
    qualifyingTime: "1 min 11 s 383 (Lando Norris)",
    raceTime: "1 min 17 s 115 (Lando Norris)",
    winner: "Max Verstappen",
    winnerTime: "1 h 28 min 20 s 227",
    avgSpeedRace: "208,682 km/h",
    winningTeam: "Redbull",
    trackImage: "../../image/gif/barcelone.gif" // Image du tracé
};

// Fonction pour afficher les données
function displayEspagneData() {
    document.getElementById('laps').textContent = espagneData.laps;
    document.getElementById('turns').textContent = espagneData.turns;
    document.getElementById('length').textContent = espagneData.length;
    document.getElementById('qualifying').textContent = espagneData.qualifyingTime;
    document.getElementById('race-time').textContent = espagneData.raceTime;
    document.getElementById('winner').textContent = espagneData.winner;
    document.getElementById('winner-time').textContent = espagneData.winnerTime;
    document.getElementById('avg-speed-race').textContent = espagneData.avgSpeedRace;
    document.getElementById('winning-team').textContent = espagneData.winningTeam;

    // Mise à jour de l'image du tracé
    const trackImage = document.querySelector(".track-img");
    trackImage.src = espagneData.trackImage;
}

// Exécuter la fonction pour afficher les données dès que le script est chargé
displayEspagneData();
