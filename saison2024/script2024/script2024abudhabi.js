// Données du circuit d'Abu Dhabi 2024
const abuDhabiData = {
    laps: 58,
    turns: 16,
    length: "5.281 km",
    qualifyingTime: "1'22.595 (Lando Norris)",
    raceTime: "1'25.637 (Kevin Magnussen)",
    winner: "Lando Norris",
    winnerTime: "1:26'33.291",
    avgSpeedRace: "212.246 km/h",
    winningTeam: "McLaren",
    trackImage: "../../image/gif/abudhabi.gif" // Image du tracé
};

// Fonction pour afficher les données
function displayAbuDhabiData() {
    document.getElementById('laps').textContent = abuDhabiData.laps;
    document.getElementById('turns').textContent = abuDhabiData.turns;
    document.getElementById('length').textContent = abuDhabiData.length;
    document.getElementById('qualifying').textContent = abuDhabiData.qualifyingTime;
    document.getElementById('race-time').textContent = abuDhabiData.raceTime;
    document.getElementById('winner').textContent = abuDhabiData.winner;
    document.getElementById('winner-time').textContent = abuDhabiData.winnerTime;
    document.getElementById('avg-speed-race').textContent = abuDhabiData.avgSpeedRace;
    document.getElementById('winning-team').textContent = abuDhabiData.winningTeam;

    // Mise à jour de l'image du tracé
    const trackImage = document.querySelector(".track-img");
    trackImage.src = abuDhabiData.trackImage;
}

// Exécuter la fonction pour afficher les données dès que le script est chargé
displayAbuDhabiData();
