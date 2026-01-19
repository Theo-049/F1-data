// Stockage des données du circuit du Japon 2023
const japanData = {
    laps: 53,
    turns: 17,
    length: "5.807 km",
    qualifying: "1 min 28 s 877 (Max Verstappen)",
    raceTime: "1 min 34 s 183 (Max Verstappen)",
    winner: "Max Verstappen",
    winnerTime: "1 h 30 min 58 s 421",
    avgSpeed: "202.786 km/h",
    winningTeam: "Redbull",
    trackImage: "../../image/gif/japon.gif" // Image du tracé
};

// Fonction pour insérer les données dans le DOM
function loadJapanData() {
    // Sélection des éléments par ID
    document.getElementById("laps").textContent = japanData.laps;
    document.getElementById("turns").textContent = japanData.turns;
    document.getElementById("length").textContent = japanData.length;
    document.getElementById("qualifying").textContent = japanData.qualifying;
    document.getElementById("race-time").textContent = japanData.raceTime;
    document.getElementById("winner").textContent = japanData.winner;
    document.getElementById("winner-time").textContent = japanData.winnerTime;
    document.getElementById("avg-speed").textContent = japanData.avgSpeed;
    document.getElementById("winning-team").textContent = japanData.winningTeam;

    // Mise à jour de l'image du tracé
    const trackImage = document.querySelector(".track-img");
    trackImage.src = japanData.trackImage;
}

// Exécuter la fonction pour afficher les données dès que le script est chargé
window.onload = loadJapanData;
