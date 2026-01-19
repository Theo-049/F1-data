// Données du circuit de Belgique 2024
const belgiumData = {
    laps: 44,
    turns: 20,
    length: "7.004 km",
    qualifyingTime: "1 min 53 s 754 (Charles Leclerc)",
    raceTime: "1 min 44 s 701 (Sergio Pérez)",
    winner: "Lewis Hamilton",
    winnerTime: "1 h 19 min 57 s 566",
    avgSpeedRace: "231,156 km/h",
    winningTeam: "Mercedes",
    trackImage: "../../image/gif/belgique.gif" // Image du tracé
};

// Fonction pour afficher les données
function displayBelgiumData() {
    document.getElementById('laps').textContent = belgiumData.laps;
    document.getElementById('turns').textContent = belgiumData.turns;
    document.getElementById('length').textContent = belgiumData.length;
    document.getElementById('qualifying').textContent = belgiumData.qualifyingTime;
    document.getElementById('race-time').textContent = belgiumData.raceTime;
    document.getElementById('winner').textContent = belgiumData.winner;
    document.getElementById('winner-time').textContent = belgiumData.winnerTime;
    document.getElementById('avg-speed-race').textContent = belgiumData.avgSpeedRace;
    document.getElementById('winning-team').textContent = belgiumData.winningTeam;

    // Mise à jour de l'image du tracé
    const trackImage = document.querySelector(".track-img");
    trackImage.src = belgiumData.trackImage;
}

// Exécuter la fonction pour afficher les données dès que le script est chargé
displayBelgiumData();
