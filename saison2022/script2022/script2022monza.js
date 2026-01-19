// Données du circuit de Monza 2022
const monzaData = {
    laps: 53,
    turns: 10,
    length: "5.793 km",
    qualifyingTime: "1 min 20 s 161 (Charles Leclerc)",
    raceTime: "1 min 24 s 030 (Sergio Pérez)",
    winner: "Max Verstappen",
    winnerTime: "1 h 20 min 27 s 511",
    avgSpeedRace: "228,729 km/h",
    winningTeam: "Redbull",
    trackImage: "../../image/gif/monza.gif" // Image du tracé
};

// Fonction pour afficher les données
function displayMonzaData() {
    document.getElementById('laps').textContent = monzaData.laps;
    document.getElementById('turns').textContent = monzaData.turns;
    document.getElementById('length').textContent = monzaData.length;
    document.getElementById('qualifying').textContent = monzaData.qualifyingTime;
    document.getElementById('race-time').textContent = monzaData.raceTime;
    document.getElementById('winner').textContent = monzaData.winner;
    document.getElementById('winner-time').textContent = monzaData.winnerTime;
    document.getElementById('avg-speed-race').textContent = monzaData.avgSpeedRace;
    document.getElementById('winning-team').textContent = monzaData.winningTeam;

    // Mise à jour de l'image du tracé
    const trackImage = document.querySelector(".track-img");
    trackImage.src = monzaData.trackImage;
}

// Exécuter la fonction pour afficher les données dès que le script est chargé
displayMonzaData();
