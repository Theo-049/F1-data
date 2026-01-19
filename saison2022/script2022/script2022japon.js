// Données du circuit du Japon 2022
const japanData = {
    laps: 53,
    turns: 17,
    length: "5.807 km",
    qualifyingTime: "1 min 29 s 304 (Max Verstappen)",
    raceTime: "1 min 44 s 411 (Zhou Guanyu)",
    winner: "Max Verstappen",
    winnerTime: "3 h 01 min 44 s 004",
    avgSpeedRace: "53,582 km/h",
    winningTeam: "Redbull",
    trackImage: "../../image/gif/japon.gif" // Image du tracé
};

// Fonction pour afficher les données
function displayJapanData() {
    document.getElementById('laps').textContent = japanData.laps;
    document.getElementById('turns').textContent = japanData.turns;
    document.getElementById('length').textContent = japanData.length;
    document.getElementById('qualifying').textContent = japanData.qualifyingTime;
    document.getElementById('race-time').textContent = japanData.raceTime;
    document.getElementById('winner').textContent = japanData.winner;
    document.getElementById('winner-time').textContent = japanData.winnerTime;
    document.getElementById('avg-speed-race').textContent = japanData.avgSpeedRace;
    document.getElementById('winning-team').textContent = japanData.winningTeam;

    // Mise à jour de l'image du tracé
    const trackImage = document.querySelector(".track-img");
    trackImage.src = japanData.trackImage;
}

// Exécuter la fonction pour afficher les données dès que le script est chargé
displayJapanData();
