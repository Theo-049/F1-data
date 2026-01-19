// Données du circuit de Bakou 2024
const bakuData = {
    laps: 51,
    turns: 20,
    length: "6.003 km",
    qualifyingTime: "1 min 41 s 365 (Charles Leclerc)",
    raceTime: "1 min 45 s 255 (Lando Norris)",
    winner: "Oscar Piastri",
    winnerTime: "1 h 32 min 58 s 007",
    avgSpeedRace: "197,522 km/h",
    winningTeam: "McLaren",
    trackImage: "../../image/gif/baku.gif" // Image du tracé
};

// Fonction pour afficher les données
function displayBakuData() {
    document.getElementById('laps').textContent = bakuData.laps;
    document.getElementById('turns').textContent = bakuData.turns;
    document.getElementById('length').textContent = bakuData.length;
    document.getElementById('qualifying').textContent = bakuData.qualifyingTime;
    document.getElementById('race-time').textContent = bakuData.raceTime;
    document.getElementById('winner').textContent = bakuData.winner;
    document.getElementById('winner-time').textContent = bakuData.winnerTime;
    document.getElementById('avg-speed-race').textContent = bakuData.avgSpeedRace;
    document.getElementById('winning-team').textContent = bakuData.winningTeam;

    // Mise à jour de l'image du tracé
    const trackImage = document.querySelector(".track-img");
    trackImage.src = bakuData.trackImage;
}

// Exécuter la fonction pour afficher les données dès que le script est chargé
displayBakuData();
