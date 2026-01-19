// Données du circuit d'Émilie-Romagne 2024
const emilieRomagneData = {
    laps: 63,
    turns: 19,
    length: "4.909 km",
    qualifyingTime: "1 min 14 s 756 (Max Verstappen)",
    raceTime: "1 min 18 s 589 (George Russell)",
    winner: "Max Verstappen",
    winnerTime: "1 h 25 min 25 s 252",
    avgSpeedRace: "217,067 km/h",
    winningTeam: "Redbull",
    trackImage: "../gif/emilieromagne.gif" // Image du tracé
};

// Fonction pour afficher les données
function displayEmilieRomagneData() {
    document.getElementById('laps').textContent = emilieRomagneData.laps;
    document.getElementById('turns').textContent = emilieRomagneData.turns;
    document.getElementById('length').textContent = emilieRomagneData.length;
    document.getElementById('qualifying').textContent = emilieRomagneData.qualifyingTime;
    document.getElementById('race-time').textContent = emilieRomagneData.raceTime;
    document.getElementById('winner').textContent = emilieRomagneData.winner;
    document.getElementById('winner-time').textContent = emilieRomagneData.winnerTime;
    document.getElementById('avg-speed-race').textContent = emilieRomagneData.avgSpeedRace;
    document.getElementById('winning-team').textContent = emilieRomagneData.winningTeam;

    // Mise à jour de l'image du tracé
    const trackImage = document.querySelector(".track-img");
    trackImage.src = emilieRomagneData.trackImage;
}

// Exécuter la fonction pour afficher les données dès que le script est chargé
displayEmilieRomagneData();
