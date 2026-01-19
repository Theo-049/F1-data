// Données du circuit d'Austin 2024
const austinData = {
    laps: 56,
    turns: 20,
    length: "5.513 km",
    qualifyingTime: "1 min 32 s 330 (Lando Norris)",
    raceTime: "1 min 37 s 330 (Esteban Ocon)",
    winner: "Charles Leclerc",
    winnerTime: "1 h 35 min 9 s 639",
    avgSpeedRace: "194.453 km/h",
    winningTeam: "Ferrari",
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
