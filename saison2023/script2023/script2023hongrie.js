// Stockage des données du circuit de Hongrie 2023
const hongrieData = {
    laps: 70,
    turns: 16,
    length: "4.381 km",
    qualifying: "1 min 16 s 609 (Lewis Hamilton)",
    raceTime: "1 min 20 s 504 (Max Verstappen)",
    winner: "Max Verstappen",
    winnerTime: "1 h 38 min 08 s 634",
    avgSpeed: "187.457 km/h",
    winningTeam: "Redbull",
    trackImage: "../../image/gif/hongrie.gif" // Image du tracé
};

// Fonction pour insérer les données dans le DOM
function loadHongrieData() {
    // Sélection des éléments par ID
    document.getElementById("laps").textContent = hongrieData.laps;
    document.getElementById("turns").textContent = hongrieData.turns;
    document.getElementById("length").textContent = hongrieData.length;
    document.getElementById("qualifying").textContent = hongrieData.qualifying;
    document.getElementById("race-time").textContent = hongrieData.raceTime;
    document.getElementById("winner").textContent = hongrieData.winner;
    document.getElementById("winner-time").textContent = hongrieData.winnerTime;
    document.getElementById("avg-speed").textContent = hongrieData.avgSpeed;
    document.getElementById("winning-team").textContent = hongrieData.winningTeam;

    // Mise à jour de l'image du tracé
    const trackImage = document.querySelector(".track-img");
    trackImage.src = hongrieData.trackImage;
}

// Charger les données dès que la page est prête
window.onload = loadHongrieData;
