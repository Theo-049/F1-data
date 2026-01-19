// Données du circuit de Las Vegas 2024
const lasVegasData = {
    laps: 50,
    turns: 17,
    length: "6.201 km",
    qualifyingTime: "1'32.312 (George Russell)",
    raceTime: "1'34.876 (Lando Norris)",
    winner: "George Russell",
    winnerTime: "1:22'05.969",
    avgSpeedRace: "226.523 km/h",
    winningTeam: "Mercedes",
    trackImage: "../../image/gif/lasvegas.gif" // Image du tracé
};

// Fonction pour afficher les données
function displayLasVegasData() {
    document.getElementById('laps').textContent = lasVegasData.laps;
    document.getElementById('turns').textContent = lasVegasData.turns;
    document.getElementById('length').textContent = lasVegasData.length;
    document.getElementById('qualifying').textContent = lasVegasData.qualifyingTime;
    document.getElementById('race-time').textContent = lasVegasData.raceTime;
    document.getElementById('winner').textContent = lasVegasData.winner;
    document.getElementById('winner-time').textContent = lasVegasData.winnerTime;
    document.getElementById('avg-speed-race').textContent = lasVegasData.avgSpeedRace;
    document.getElementById('winning-team').textContent = lasVegasData.winningTeam;

    // Mise à jour de l'image du tracé
    const trackImage = document.querySelector(".track-img");
    trackImage.src = lasVegasData.trackImage;
}

// Exécuter la fonction pour afficher les données dès que le script est chargé
displayLasVegasData();
