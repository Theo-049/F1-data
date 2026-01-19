// Données du circuit d'Austin 2022
const austinData = {
    laps: 56,
    turns: 20,
    length: "5.513 km",
    qualifyingTime: "1 min 34 s 356 (Carlos Sainz Jr)",
    raceTime: "1 min 38 s 788 (Georges Russell)",
    winner: "Max Verstappen",
    winnerTime: "1 h 42 min 11 s 687",
    avgSpeedRace: "181,069 km/h",
    winningTeam: "Redbull",
    trackImage: "../../image/gif/austin.gif" // Image du tracé
};

// Fonction pour afficher les données
function displayAustinData() {
    document.getElementById('laps').textContent = austinData.laps;
    document.getElementById('turns').textContent = austinData.turns;
    document.getElementById('length').textContent = austinData.length;
    document.getElementById('qualifying').textContent = austinData.qualifyingTime;
    document.getElementById('race-time').textContent = austinData.raceTime;
    document.getElementById('winner').textContent = austinData.winner;
    document.getElementById('winner-time').textContent = austinData.winnerTime;
    document.getElementById('avg-speed-race').textContent = austinData.avgSpeedRace;
    document.getElementById('winning-team').textContent = austinData.winningTeam;

    // Mise à jour de l'image du tracé
    const trackImage = document.querySelector(".track-img");
    trackImage.src = austinData.trackImage;
}

// Exécuter la fonction pour afficher les données dès que le script est chargé
displayAustinData();
