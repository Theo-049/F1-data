// Données du circuit d'Émilie-Romagne 2024
const emiliaData = {
    laps: 63,
    turns: 19,
    length: "4.909 km",
    qualifyingTime: "1 min 14 s 756 (Max Verstappen)",
    raceTime: "1 min 18 s 589 (Georges Russell)",
    winner: "Max Verstappen",
    winnerTime: "1 h 25 min 25 s 252",
    avgSpeedRace: "217.067 km/h",
    winningTeam: "Redbull",
    trackImage: "../../image/gif/emilie_romagne.gif" // Image du tracé
};

// Fonction pour afficher les données
function displayEmiliaData() {
    document.getElementById('laps').textContent = emiliaData.laps;
    document.getElementById('turns').textContent = emiliaData.turns;
    document.getElementById('length').textContent = emiliaData.length;
    document.getElementById('qualifying').textContent = emiliaData.qualifyingTime;
    document.getElementById('race-time').textContent = emiliaData.raceTime;
    document.getElementById('winner').textContent = emiliaData.winner;
    document.getElementById('winner-time').textContent = emiliaData.winnerTime;
    document.getElementById('avg-speed-race').textContent = emiliaData.avgSpeedRace;
    document.getElementById('winning-team').textContent = emiliaData.winningTeam;

    // Mise à jour de l'image du tracé
    const trackImage = document.querySelector(".track-img");
    trackImage.src = emiliaData.trackImage;
}

// Exécuter la fonction pour afficher les données dès que le script est chargé
displayEmiliaData();
