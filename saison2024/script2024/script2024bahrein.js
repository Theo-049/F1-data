// Stockage des données du circuit de Bahreïn 2024
const bahreinData = {
    laps: 57,
    turns: 15,
    length: "5.412 km",
    qualifying: "1 min 29 s 179 (Max Verstappen)",
    raceTime: "1 min 32 s 608 (Max Verstappen)",
    winner: "Max Verstappen",
    winnerTime: "1:31'44.742",
    avgSpeed: "201.581 km/h",
    winningTeam: "Redbull",
    trackImage: "../../image/gif/bahrein.gif" // Image du tracé
};

// Fonction pour insérer les données dans le DOM
function loadBahreinData() {
    // Sélection des éléments par ID
    document.getElementById("laps").textContent = bahreinData.laps;
    document.getElementById("turns").textContent = bahreinData.turns;
    document.getElementById("length").textContent = bahreinData.length;
    document.getElementById("qualifying").textContent = bahreinData.qualifying;
    document.getElementById("race-time").textContent = bahreinData.raceTime;
    document.getElementById("winner").textContent = bahreinData.winner;
    document.getElementById("winner-time").textContent = bahreinData.winnerTime;
    document.getElementById("avg-speed").textContent = bahreinData.avgSpeed;
    document.getElementById("winning-team").textContent = bahreinData.winningTeam;

    // Mise à jour de l'image du tracé
    const trackImage = document.querySelector(".track-img");
    trackImage.src = bahreinData.trackImage;
}

// Charger les données dès que la page est prête
window.onload = loadBahreinData;
