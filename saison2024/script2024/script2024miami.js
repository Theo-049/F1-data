// Données du circuit de Miami 2024
const miamiData = {
    laps: 57,
    turns: 19,
    length: "5.412 km",
    qualifyingTime: "1 min 27 s 241 (Max Verstappen)",
    raceTime: "1 min 30 s 634 (Oscar Piastri)",
    winner: "Lando Norris",
    winnerTime: "1 h 30 min 49 s 876",
    avgSpeedRace: "203.670 km/h",
    winningTeam: "McLaren",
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
