// Données du circuit de Hongrie 2022
const hungaryData = {
    laps: 70,
    turns: 16,
    length: "4.381 km",
    qualifyingTime: "1 min 17 s 377 (Georges Russell)",
    raceTime: "1 min 21 s 386 (Lewis Hamilton)",
    winner: "Max Verstappen",
    winnerTime: "1 h 39 min 35 s 912",
    avgSpeedRace: "184,720 km/h",
    winningTeam: "Redbull",
    trackImage: "../../image/gif/hongrie.gif" // Image du tracé
};

// Fonction pour afficher les données
function displayHungaryData() {
    document.getElementById('laps').textContent = hungaryData.laps;
    document.getElementById('turns').textContent = hungaryData.turns;
    document.getElementById('length').textContent = hungaryData.length;
    document.getElementById('qualifying').textContent = hungaryData.qualifyingTime;
    document.getElementById('race-time').textContent = hungaryData.raceTime;
    document.getElementById('winner').textContent = hungaryData.winner;
    document.getElementById('winner-time').textContent = hungaryData.winnerTime;
    document.getElementById('avg-speed-race').textContent = hungaryData.avgSpeedRace;
    document.getElementById('winning-team').textContent = hungaryData.winningTeam;

    // Mise à jour de l'image du tracé
    const trackImage = document.querySelector(".track-img");
    trackImage.src = hungaryData.trackImage;
}

// Exécuter la fonction pour afficher les données dès que le script est chargé
displayHungaryData();
