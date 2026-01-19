// Stockage des données du circuit d'Abu Dhabi 2023
const abuDhabiData = {
    laps: 58,
    turns: 16,
    length: "5.281 km",
    qualifying: "1 min 23 s 445 (Max Verstappen)",
    raceTime: "1 min 26 s 993 (Max Verstappen)",
    winner: "Max Verstappen",
    winnerTime: "1 h 27 min 02 s 624",
    avgSpeed: "211.054 km/h",
    winningTeam: "Redbull",
    trackImage: "../../image/gif/abudhabi.gif" // Image du tracé
};

// Fonction pour insérer les données dans le DOM
function loadAbuDhabiData() {
    // Sélection des éléments par ID
    document.getElementById("laps").textContent = abuDhabiData.laps;
    document.getElementById("turns").textContent = abuDhabiData.turns;
    document.getElementById("length").textContent = abuDhabiData.length;
    document.getElementById("qualifying").textContent = abuDhabiData.qualifying;
    document.getElementById("race-time").textContent = abuDhabiData.raceTime;
    document.getElementById("winner").textContent = abuDhabiData.winner;
    document.getElementById("winner-time").textContent = abuDhabiData.winnerTime;
    document.getElementById("avg-speed").textContent = abuDhabiData.avgSpeed;
    document.getElementById("winning-team").textContent = abuDhabiData.winningTeam;

    // Mise à jour de l'image du tracé
    const trackImage = document.querySelector(".track-img");
    trackImage.src = abuDhabiData.trackImage;
}

// Exécuter la fonction pour afficher les données dès que le script est chargé
window.onload = loadAbuDhabiData;
