// Données du circuit de Miami 2022
const miamiData = {
    laps: 57,
    turns: 19,
    length: "5.410 km",
    qualifyingTime: "1 min 28 s 796 (Charles Leclerc)",
    raceTime: "1 min 31 s 361 (Max Verstappen)",
    winner: "Max Verstappen",
    winnerTime: "1 h 31 min 361 s",
    avgSpeedRace: "195.960 km/h",
    winningTeam: "Redbull",
    trackImage: "../../image/gif/miami.gif" // Image du tracé
};

// Fonction pour afficher les données
function displayMiamiData() {
    document.getElementById('laps').textContent = miamiData.laps;
    document.getElementById('turns').textContent = miamiData.turns;
    document.getElementById('length').textContent = miamiData.length;
    document.getElementById('qualifying').textContent = miamiData.qualifyingTime;
    document.getElementById('race-time').textContent = miamiData.raceTime;
    document.getElementById('winner').textContent = miamiData.winner;
    document.getElementById('winner-time').textContent = miamiData.winnerTime;
    document.getElementById('avg-speed-race').textContent = miamiData.avgSpeedRace;
    document.getElementById('winning-team').textContent = miamiData.winningTeam;

    // Mise à jour de l'image du tracé
    const trackImage = document.querySelector(".track-img");
    trackImage.src = miamiData.trackImage;
}

// Exécuter la fonction pour afficher les données dès que le script est chargé
displayMiamiData();
