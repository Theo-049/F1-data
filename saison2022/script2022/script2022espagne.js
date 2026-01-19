// Données du circuit d'Espagne 2022
const espagneData = {
    laps: 66,
    turns: 16,
    length: "4.675 km",
    qualifyingTime: "1 min 18 s 750 (Charles Leclerc)",
    raceTime: "1 min 24 s 108 (Sergio Pérez)",
    winner: "Max Verstappen",
    winnerTime: "1 h 37 min 20 s 475",
    avgSpeedRace: "190.109 km/h",
    winningTeam: "Redbull",
    trackImage: "../../image/gif/barcelone.gif" // Image du tracé
};

// Fonction pour afficher les données
function displayEspagneData() {
    document.getElementById('laps').textContent = espagneData.laps;
    document.getElementById('turns').textContent = espagneData.turns;
    document.getElementById('length').textContent = espagneData.length;
    document.getElementById('qualifying').textContent = espagneData.qualifyingTime;
    document.getElementById('race-time').textContent = espagneData.raceTime;
    document.getElementById('winner').textContent = espagneData.winner;
    document.getElementById('winner-time').textContent = espagneData.winnerTime;
    document.getElementById('avg-speed-race').textContent = espagneData.avgSpeedRace;
    document.getElementById('winning-team').textContent = espagneData.winningTeam;

    // Mise à jour de l'image du tracé
    const trackImage = document.querySelector(".track-img");
    trackImage.src = espagneData.trackImage;
}

// Exécuter la fonction pour afficher les données dès que le script est chargé
displayEspagneData();
