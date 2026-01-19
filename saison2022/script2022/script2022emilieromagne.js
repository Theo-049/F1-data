// Données du circuit d'Émilie-Romagne 2022
const emilieRomagneData = {
    laps: 63,
    turns: 19,
    length: "4.933 km",
    qualifyingTime: "1 min 27 s 999 (Max Verstappen)",
    raceTime: "1 min 18 s 446 (Max Verstappen)",
    winner: "Max Verstappen",
    winnerTime: "1 h 32 min 7 s 986",
    avgSpeedRace: "201.263 km/h",
    winningTeam: "Redbull",
    trackImage: "../../image/gif/emilie_romagne.gif" // Image du tracé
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
