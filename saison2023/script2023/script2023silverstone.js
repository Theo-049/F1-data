// Stockage des données du circuit de Silverstone 2023
const silverstoneData = {
    laps: 52,
    turns: 18,
    length: "5.891 km",
    qualifying: "1 min 26 s 720 (Max Verstappen)",
    raceTime: "1 min 30 s 275 (Max Verstappen)",
    winner: "Max Verstappen",
    winnerTime: "1 h 25 min 16 s 938",
    avgSpeed: "215.424 km/h",
    winningTeam: "Redbull",
    trackImage: "../../image/gif/silverstone.gif" // Image du tracé
};

// Fonction pour insérer les données dans le DOM
function loadSilverstoneData() {
    // Sélection des éléments par ID
    document.getElementById("laps").textContent = silverstoneData.laps;
    document.getElementById("turns").textContent = silverstoneData.turns;
    document.getElementById("length").textContent = silverstoneData.length;
    document.getElementById("qualifying").textContent = silverstoneData.qualifying;
    document.getElementById("race-time").textContent = silverstoneData.raceTime;
    document.getElementById("winner").textContent = silverstoneData.winner;
    document.getElementById("winner-time").textContent = silverstoneData.winnerTime;
    document.getElementById("avg-speed").textContent = silverstoneData.avgSpeed;
    document.getElementById("winning-team").textContent = silverstoneData.winningTeam;

    // Mise à jour de l'image du tracé
    const trackImage = document.querySelector(".track-img");
    trackImage.src = silverstoneData.trackImage;
}

// Charger les données dès que la page est prête
window.onload = loadSilverstoneData;
