// Données du circuit de Singapour 2024
const singaporeData = {
    laps: 62,
    turns: 19,
    length: "4.940 km",
    qualifyingTime: "1 min 29 s 525 (Lando Norris)",
    raceTime: "1 min 34 s 468 (Daniel Ricciardo)",
    winner: "Lando Norris",
    winnerTime: "1 h 42 min 34 s 832",
    avgSpeedRace: "182.090 km/h",
    winningTeam: "McLaren",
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
