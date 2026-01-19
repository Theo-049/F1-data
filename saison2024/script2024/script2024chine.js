// Données du circuit de Chine 2024
const chinaData = {
    laps: 56,
    turns: 16,
    length: "5.451 km",
    qualifyingTime: "1 min 33 s 660 (Max Verstappen)",
    raceTime: "1 min 37 s 810 (Fernando Alonso)",
    winner: "Max Verstappen",
    winnerTime: "1:40'52.554",
    avgSpeedRace: "181.450 km/h",
    winningTeam: "Redbull",
    trackImage: "../../image/gif/chine.gif" // Image du tracé
};

// Fonction pour afficher les données
function displayChinaData() {
    document.getElementById('laps').textContent = chinaData.laps;
    document.getElementById('turns').textContent = chinaData.turns;
    document.getElementById('length').textContent = chinaData.length;
    document.getElementById('qualifying').textContent = chinaData.qualifyingTime;
    document.getElementById('race-time').textContent = chinaData.raceTime;
    document.getElementById('winner').textContent = chinaData.winner;
    document.getElementById('winner-time').textContent = chinaData.winnerTime;
    document.getElementById('avg-speed-race').textContent = chinaData.avgSpeedRace;
    document.getElementById('winning-team').textContent = chinaData.winningTeam;

    // Mise à jour de l'image du tracé
    const trackImage = document.querySelector(".track-img");
    trackImage.src = chinaData.trackImage;
}

// Exécuter la fonction pour afficher les données dès que le script est chargé
displayChinaData();
