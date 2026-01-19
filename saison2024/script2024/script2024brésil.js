// Données du circuit du Brésil 2024
const brazilData = {
    laps: 71,
    turns: 15,
    length: "4.309 km",
    qualifyingTime: "1 min 23 s 405 (Lando Norris)",
    raceTime: "1 min 20 s 472 (Max Verstappen)",
    winner: "Max Verstappen",
    winnerTime: "2 h 6 min 54 s 430",
    avgSpeedRace: "140.541 km/h",
    winningTeam: "Redbull",
    trackImage: "../../image/gif/brésil.gif" // Image du tracé
};

// Fonction pour afficher les données
function displayBrazilData() {
    document.getElementById('laps').textContent = brazilData.laps;
    document.getElementById('turns').textContent = brazilData.turns;
    document.getElementById('length').textContent = brazilData.length;
    document.getElementById('qualifying').textContent = brazilData.qualifyingTime;
    document.getElementById('race-time').textContent = brazilData.raceTime;
    
    document.getElementById('winner').textContent = brazilData.winner;
    document.getElementById('winner-time').textContent = brazilData.winnerTime;
    document.getElementById('avg-speed-race').textContent = brazilData.avgSpeedRace;
    document.getElementById('winning-team').textContent = brazilData.winningTeam;

    // Mise à jour de l'image du tracé
    const trackImage = document.querySelector(".track-img");
    trackImage.src = brazilData.trackImage;
}

// Exécuter la fonction pour afficher les données dès que le script est chargé
displayBrazilData();

