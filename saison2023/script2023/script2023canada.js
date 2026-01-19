// Stockage des données du circuit du Canada 2023
const canadaData = {
    laps: 70,
    turns: 14,
    length: "4.361 km",
    qualifying: "1'25.858 (Max Verstappen)",
    raceTime: "1 min 14 s 481 (Sergio Pérez)",
    winner: "Max Verstappen",
    winnerTime: "1:33'58.348",
    avgSpeed: "194.910 km/h",
    winningTeam: "Redbull",
    trackImage: "../../image/gif/canada.gif" // Image du tracé
};

// Fonction pour insérer les données dans le DOM
function loadCanadaData() {
    // Sélection des éléments par ID
    document.getElementById("laps").textContent = canadaData.laps;
    document.getElementById("turns").textContent = canadaData.turns;
    document.getElementById("length").textContent = canadaData.length;
    document.getElementById("qualifying").textContent = canadaData.qualifying;
    document.getElementById("race-time").textContent = canadaData.raceTime;
    document.getElementById("winner").textContent = canadaData.winner;
    document.getElementById("winner-time").textContent = canadaData.winnerTime;
    document.getElementById("avg-speed").textContent = canadaData.avgSpeed;
    document.getElementById("winning-team").textContent = canadaData.winningTeam;

    // Mise à jour de l'image du tracé
    const trackImage = document.querySelector(".track-img");
    trackImage.src = canadaData.trackImage;
}

// Charger les données dès que la page est prête
window.onload = loadCanadaData;
