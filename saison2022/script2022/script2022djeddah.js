// Données du circuit de Djeddah 2022
const jeddahData = {
    laps: 50,
    turns: 27,
    length: "6.174 km",
    qualifyingTime: "1 min 28 s 200 (Sergio Pérez)",
    raceTime: "1 min 31 s 634 (Charles Leclerc)",
    winner: "Max Verstappen",
    winnerTime: "1 h 24 min 19 s 293",
    avgSpeedRace: "219.481 km/h",
    winningTeam: "Redbull",
    trackImage: "../../image/gif/djeddah.gif" // Image du tracé
};

// Fonction pour afficher les données
function displayJeddahData() {
    document.getElementById('laps').textContent = jeddahData.laps;
    document.getElementById('turns').textContent = jeddahData.turns;
    document.getElementById('length').textContent = jeddahData.length;
    document.getElementById('qualifying').textContent = jeddahData.qualifyingTime;
    document.getElementById('race-time').textContent = jeddahData.raceTime;
    document.getElementById('winner').textContent = jeddahData.winner;
    document.getElementById('winner-time').textContent = jeddahData.winnerTime;
    document.getElementById('avg-speed-race').textContent = jeddahData.avgSpeedRace;
    document.getElementById('winning-team').textContent = jeddahData.winningTeam;

    // Mise à jour de l'image du tracé
    const trackImage = document.querySelector(".track-img");
    trackImage.src = jeddahData.trackImage;
}

// Exécuter la fonction pour afficher les données dès que le script est chargé
displayJeddahData();
