// Stockage des données du circuit de Miami 2023
const miamiData = {
    laps: 57,
    turns: 19,
    length: "5.412 km",
    qualifying: "1 min 40 s 203 (Charles Leclerc)",
    raceTime: "1 min 29 s 708 (Max Verstappen)",
    winner: "Max Verstappen",
    winnerTime: "1 h 27 min 38 s 241",
    avgSpeed: "211.092 km/h",
    winningTeam: "Redbull",
    trackImage: "../../image/gif/miami.gif" // Image du tracé
};

// Fonction pour insérer les données dans le DOM
function loadMiamiData() {
    // Sélection des éléments par ID
    document.getElementById("laps").textContent = miamiData.laps;
    document.getElementById("turns").textContent = miamiData.turns;
    document.getElementById("length").textContent = miamiData.length;
    document.getElementById("qualifying").textContent = miamiData.qualifying;
    document.getElementById("race-time").textContent = miamiData.raceTime;
    document.getElementById("winner").textContent = miamiData.winner;
    document.getElementById("winner-time").textContent = miamiData.winnerTime;
    document.getElementById("avg-speed").textContent = miamiData.avgSpeed;
    document.getElementById("winning-team").textContent = miamiData.winningTeam;

    // Mise à jour de l'image du tracé
    const trackImage = document.querySelector(".track-img");
    trackImage.src = miamiData.trackImage;
}

// Charger les données dès que la page est prête
window.onload = loadMiamiData;
