// Données du circuit d'Autriche 2022
const autricheData = {
    laps: 71,
    turns: 10,
    length: "4.326 km",
    qualifyingTime: "1 min 4 s 984 (Max Verstappen)",
    raceTime: "1 min 7 s 275 (Max Verstappen)",
    winner: "Charles Leclerc",
    winnerTime: "1 h 24 min 24 s 312",
    avgSpeedRace: "217.843 km/h",
    winningTeam: "Ferrari",
    trackImage: "../../image/gif/autriche.gif" // Image du tracé
};

// Fonction pour afficher les données
function displayAutricheData() {
    document.getElementById('laps').textContent = autricheData.laps;
    document.getElementById('turns').textContent = autricheData.turns;
    document.getElementById('length').textContent = autricheData.length;
    document.getElementById('qualifying').textContent = autricheData.qualifyingTime;
    document.getElementById('race-time').textContent = autricheData.raceTime;
    document.getElementById('winner').textContent = autricheData.winner;
    document.getElementById('winner-time').textContent = autricheData.winnerTime;
    document.getElementById('avg-speed-race').textContent = autricheData.avgSpeedRace;
    document.getElementById('winning-team').textContent = autricheData.winningTeam;

    // Mise à jour de l'image du tracé
    const trackImage = document.querySelector(".track-img");
    trackImage.src = autricheData.trackImage;
}

// Exécuter la fonction pour afficher les données dès que le script est chargé
displayAutricheData();
