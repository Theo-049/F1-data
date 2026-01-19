// Données du circuit du Canada 2024
const canadaData = {
    laps: 70,
    turns: 14,
    length: "4.361 km",
    qualifyingTime: "1 min 12 s 000 (George Russell)",
    raceTime: "1 min 14 s 856 (Lewis Hamilton)",
    winner: "Max Verstappen",
    winnerTime: "1 h 45 min 47 s 927",
    avgSpeedRace: "173.122 km/h",
    winningTeam: "Redbull",
    trackImage: "../../image/gif/canada.gif" // Image du tracé
};

// Fonction pour afficher les données
function displayCanadaData() {
    document.getElementById('laps').textContent = canadaData.laps;
    document.getElementById('turns').textContent = canadaData.turns;
    document.getElementById('length').textContent = canadaData.length;
    document.getElementById('qualifying').textContent = canadaData.qualifyingTime;
    document.getElementById('race-time').textContent = canadaData.raceTime;
    document.getElementById('winner').textContent = canadaData.winner;
    document.getElementById('winner-time').textContent = canadaData.winnerTime;
    document.getElementById('avg-speed-race').textContent = canadaData.avgSpeedRace;
    document.getElementById('winning-team').textContent = canadaData.winningTeam;

    // Mise à jour de l'image du tracé
    const trackImage = document.querySelector(".track-img");
    trackImage.src = canadaData.trackImage;
}

// Exécuter la fonction pour afficher les données dès que le script est chargé
displayCanadaData();
