// Données du circuit de Hongrie 2024
const hungaryData = {
    laps: 70,
    turns: 16,
    length: "4.381 km",
    qualifyingTime: "1 min 15 s 227 (Lando Norris)",
    raceTime: "1 min 20 s 305 (Georges Russell)",
    winner: "Oscar Piastri",
    winnerTime: "1 h 38 min 1 s 989",
    avgSpeedRace: "187,669 km/h",
    winningTeam: "McLaren",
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
