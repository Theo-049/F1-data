// Données du circuit de Monaco 2022
const monacoData = {
    laps: 64,
    turns: 18,
    length: "3.337 km",
    qualifyingTime: "1 min 11 s 376 (Charles Leclerc)",
    raceTime: "1 min 14 s 693 (Lando Norris)",
    winner: "Sergio Pérez",
    winnerTime: "1 h 56 min 30 s 265",
    avgSpeedRace: "109.988 km/h",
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
