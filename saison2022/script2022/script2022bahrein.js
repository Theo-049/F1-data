// Données du circuit de Bahreïn 2022
const bahrainData = {
    laps: 57,
    turns: 15,
    length: "5.412 km",
    qualifyingTime: "1 min 30 s 558 (Charles Leclerc)",
    raceTime: "1 min 34 s 570 (Charles Leclerc)",
    winner: "Charles Leclerc",
    winnerTime: "1 h 37 min 33 s 584",
    avgSpeedRace: "189.568 km/h",
    winningTeam: "Ferrari",
    trackImage: "../../image/gif/bahrein.gif" // Image du tracé
};

// Fonction pour afficher les données
function displayBahrainData() {
    document.getElementById('laps').textContent = bahrainData.laps;
    document.getElementById('turns').textContent = bahrainData.turns;
    document.getElementById('length').textContent = bahrainData.length;
    document.getElementById('qualifying').textContent = bahrainData.qualifyingTime;
    document.getElementById('race-time').textContent = bahrainData.raceTime;
    document.getElementById('winner').textContent = bahrainData.winner;
    document.getElementById('winner-time').textContent = bahrainData.winnerTime;
    document.getElementById('avg-speed-race').textContent = bahrainData.avgSpeedRace;
    document.getElementById('winning-team').textContent = bahrainData.winningTeam;

    // Mise à jour de l'image du tracé
    const trackImage = document.querySelector(".track-img");
    trackImage.src = bahrainData.trackImage;
}

// Exécuter la fonction pour afficher les données dès que le script est chargé
displayBahrainData();
