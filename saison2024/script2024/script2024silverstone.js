// Données du circuit de Silverstone 2024
const silverstoneData = {
    laps: 52,
    turns: 18,
    length: "5.891 km",
    qualifyingTime: "1 min 25 s 819 (Georges Russell)",
    raceTime: "1 min 28 s 293 (Carlos Sainz Jr)",
    winner: "Lewis Hamilton",
    winnerTime: "1 h 22 min 27 s 059",
    avgSpeedRace: "222,822 km/h",
    winningTeam: "Mercedes",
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
