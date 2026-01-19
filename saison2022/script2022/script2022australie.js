// Données du circuit d'Australie 2022
const australieData = {
    laps: 58,
    turns: 16,
    length: "5.278 km",
    qualifyingTime: "1 min 17 s 868 (Charles Leclerc)",
    raceTime: "1 min 20 s 260 (Charles Leclerc)",
    winner: "Charles Leclerc",
    winnerTime: "1 h 27 min 46 s 548",
    avgSpeedRace: "209.254 km/h",
    winningTeam: "Ferrari",
    trackImage: "../../image/gif/australie.gif" // Image du tracé
};

// Fonction pour afficher les données
function displayAustralieData() {
    document.getElementById('laps').textContent = australieData.laps;
    document.getElementById('turns').textContent = australieData.turns;
    document.getElementById('length').textContent = australieData.length;
    document.getElementById('qualifying').textContent = australieData.qualifyingTime;
    document.getElementById('race-time').textContent = australieData.raceTime;
    document.getElementById('winner').textContent = australieData.winner;
    document.getElementById('winner-time').textContent = australieData.winnerTime;
    document.getElementById('avg-speed-race').textContent = australieData.avgSpeedRace;
    document.getElementById('winning-team').textContent = australieData.winningTeam;

    // Mise à jour de l'image du tracé
    const trackImage = document.querySelector(".track-img");
    trackImage.src = australieData.trackImage;
}

// Exécuter la fonction pour afficher les données dès que le script est chargé
displayAustralieData();
