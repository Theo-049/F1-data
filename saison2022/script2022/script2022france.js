// Données du circuit de France 2022
const franceData = {
    laps: 53,
    turns: 15,
    length: "5.861 km",
    qualifyingTime: "1 min 30 s 872 (Charles Leclerc)",
    raceTime: "1 min 35 s 781 (Carlos Sainz)",
    winner: "Max Verstappen",
    winnerTime: "1 h 30 min 2 s 112",
    avgSpeedRace: "206,379 km/h",
    winningTeam: "Redbull",
    trackImage: "../../image/gif/france.gif" // Image du tracé
};

// Fonction pour afficher les données
function displayFranceData() {
    document.getElementById('laps').textContent = franceData.laps;
    document.getElementById('turns').textContent = franceData.turns;
    document.getElementById('length').textContent = franceData.length;
    document.getElementById('qualifying').textContent = franceData.qualifyingTime;
    document.getElementById('race-time').textContent = franceData.raceTime;
    document.getElementById('winner').textContent = franceData.winner;
    document.getElementById('winner-time').textContent = franceData.winnerTime;
    document.getElementById('avg-speed-race').textContent = franceData.avgSpeedRace;
    document.getElementById('winning-team').textContent = franceData.winningTeam;

    // Mise à jour de l'image du tracé
    const trackImage = document.querySelector(".track-img");
    trackImage.src = franceData.trackImage;
}

// Exécuter la fonction pour afficher les données dès que le script est chargé
displayFranceData();
