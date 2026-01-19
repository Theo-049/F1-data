// Données du circuit de Silverstone 2022
const silverstoneData = {
    laps: 52,
    turns: 18,
    length: "5.891 km",
    qualifyingTime: "1 min 40 s 983 (Carlos Sainz Jr)",
    raceTime: "1 min 30 s 510 (Lewis Hamilton)",
    winner: "Carlos Sainz",
    winnerTime: "2 h 17 min 50 s 311",
    avgSpeedRace: "133.285 km/h",
    winningTeam: "Redbull",
    trackImage: "../../image/gif/silverstone.gif" // Image du tracé
};

// Fonction pour afficher les données
function displaySilverstoneData() {
    document.getElementById('laps').textContent = silverstoneData.laps;
    document.getElementById('turns').textContent = silverstoneData.turns;
    document.getElementById('length').textContent = silverstoneData.length;
    document.getElementById('qualifying').textContent = silverstoneData.qualifyingTime;
    document.getElementById('race-time').textContent = silverstoneData.raceTime;
    document.getElementById('winner').textContent = silverstoneData.winner;
    document.getElementById('winner-time').textContent = silverstoneData.winnerTime;
    document.getElementById('avg-speed-race').textContent = silverstoneData.avgSpeedRace;
    document.getElementById('winning-team').textContent = silverstoneData.winningTeam;

    // Mise à jour de l'image du tracé
    const trackImage = document.querySelector(".track-img");
    trackImage.src = silverstoneData.trackImage;
}

// Exécuter la fonction pour afficher les données dès que le script est chargé
displaySilverstoneData();
