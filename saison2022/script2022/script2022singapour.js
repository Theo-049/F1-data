// Données du circuit de Singapour 2022
const singaporeData = {
    laps: 59,
    turns: 23,
    length: "5.063 km",
    qualifyingTime: "1 min 49 s 412 (Charles Leclerc)",
    raceTime: "1 min 46 s 458 (Georges Russell)",
    winner: "Sergio Pérez",
    winnerTime: "2 h 02 min 20 s 238",
    avgSpeedRace: "146,437 km/h",
    winningTeam: "Ferrari",
    trackImage: "../../image/gif/singapour.gif" // Image du tracé
};

// Fonction pour afficher les données
function displaySingaporeData() {
    document.getElementById('laps').textContent = singaporeData.laps;
    document.getElementById('turns').textContent = singaporeData.turns;
    document.getElementById('length').textContent = singaporeData.length;
    document.getElementById('qualifying').textContent = singaporeData.qualifyingTime;
    document.getElementById('race-time').textContent = singaporeData.raceTime;
    document.getElementById('winner').textContent = singaporeData.winner;
    document.getElementById('winner-time').textContent = singaporeData.winnerTime;
    document.getElementById('avg-speed-race').textContent = singaporeData.avgSpeedRace;
    document.getElementById('winning-team').textContent = singaporeData.winningTeam;

    // Mise à jour de l'image du tracé
    const trackImage = document.querySelector(".track-img");
    trackImage.src = singaporeData.trackImage;
}

// Exécuter la fonction pour afficher les données dès que le script est chargé
displaySingaporeData();
