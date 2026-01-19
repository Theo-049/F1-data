// Données du circuit de Monaco 2024
const monacoData = {
    laps: 78,
    turns: 18,
    length: "3.337 km",
    qualifyingTime: "1 min 10 s 270 (Charles Leclerc)",
    raceTime: "1 min 14 s 165 (Lewis Hamilton)",
    winner: "Charles Leclerc",
    winnerTime: "2 h 23 min 15 s 554",
    avgSpeedRace: "109.013 km/h",
    winningTeam: "Redbull",
    trackImage: "../../image/gif/monaco.gif" // Image du tracé
};

// Fonction pour afficher les données
function displayMonacoData() {
    document.getElementById('laps').textContent = monacoData.laps;
    document.getElementById('turns').textContent = monacoData.turns;
    document.getElementById('length').textContent = monacoData.length;
    document.getElementById('qualifying').textContent = monacoData.qualifyingTime;
    document.getElementById('race-time').textContent = monacoData.raceTime;
    document.getElementById('winner').textContent = monacoData.winner;
    document.getElementById('winner-time').textContent = monacoData.winnerTime;
    document.getElementById('avg-speed-race').textContent = monacoData.avgSpeedRace;
    document.getElementById('winning-team').textContent = monacoData.winningTeam;

    // Mise à jour de l'image du tracé
    const trackImage = document.querySelector(".track-img");
    trackImage.src = monacoData.trackImage;
}

// Exécuter la fonction pour afficher les données dès que le script est chargé
displayMonacoData();
