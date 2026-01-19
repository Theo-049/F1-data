// Stockage des données du circuit de Bakou 2023
const bakouData = {
    laps: 51,
    turns: 20,
    length: "6.003 km",
    qualifying: "1 min 40 s 203 (Charles Leclerc)",
    raceTime: "1 min 43 s 370 (George Russell)",
    winner: "Sergio Perez",
    winnerTime: "1 h 32 min 42 s 436",
    avgSpeed: "198.074 km/h",
    winningTeam: "Redbull",
    trackImage: "../../image/gif/baku.gif" // Image du tracé
};

// Fonction pour insérer les données dans le DOM
function loadBakouData() {
    // Sélection des éléments par ID
    document.getElementById("laps").textContent = bakouData.laps;
    document.getElementById("turns").textContent = bakouData.turns;
    document.getElementById("length").textContent = bakouData.length;
    document.getElementById("qualifying").textContent = bakouData.qualifying;
    document.getElementById("race-time").textContent = bakouData.raceTime;
    document.getElementById("winner").textContent = bakouData.winner;
    document.getElementById("winner-time").textContent = bakouData.winnerTime;
    document.getElementById("avg-speed").textContent = bakouData.avgSpeed;
    document.getElementById("winning-team").textContent = bakouData.winningTeam;

    // Mise à jour de l'image du tracé
    const trackImage = document.querySelector(".track-img");
    trackImage.src = bakouData.trackImage;
}

// Charger les données dès que la page est prête
window.onload = loadBakouData;
