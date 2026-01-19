// Données du circuit du Qatar 2024
const qatarData = {
    laps: 57,
    turns: 16,
    length: "5.280 km",
    qualifyingTime: "1'20.520 (Max Verstappen)",
    raceTime: "1'22.384 (Lando Norris)",
    winner: "Max Verstappen",
    winnerTime: "1:31'05.323",
    avgSpeedRace: "203.281 km/h",
    winningTeam: "Red Bull",
    trackImage: "../../image/gif/qatar.gif" // Image du tracé
};

// Fonction pour afficher les données
function displayQatarData() {
    document.getElementById('laps').textContent = qatarData.laps;
    document.getElementById('turns').textContent = qatarData.turns;
    document.getElementById('length').textContent = qatarData.length;
    document.getElementById('qualifying').textContent = qatarData.qualifyingTime;
    document.getElementById('race-time').textContent = qatarData.raceTime;
    document.getElementById('winner').textContent = qatarData.winner;
    document.getElementById('winner-time').textContent = qatarData.winnerTime;
    document.getElementById('avg-speed-race').textContent = qatarData.avgSpeedRace;
    document.getElementById('winning-team').textContent = qatarData.winningTeam;

    // Mise à jour de l'image du tracé
    const trackImage = document.querySelector(".track-img");
    trackImage.src = qatarData.trackImage;
}

// Exécuter la fonction pour afficher les données dès que le script est chargé
displayQatarData();
