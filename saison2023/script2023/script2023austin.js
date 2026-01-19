// Stockage des données du circuit d'Austin 2023
const austinData = {
    laps: 56,
    turns: 20,
    length: "5.513 km",
    qualifying: "1 min 34 s 723 (Charles Leclerc)",
    raceTime: "1 min 38 s 139 (Yuki Tsunoda)",
    winner: "Max Verstappen",
    winnerTime: "1 h 35 min 21 s 362",
    avgSpeed: "194.054 km/h",
    winningTeam: "Redbull",
    trackImage: "../../image/gif/austin.gif" // Image du tracé
};

// Fonction pour insérer les données dans le DOM
function loadAustinData() {
    // Sélection des éléments par ID
    document.getElementById("laps").textContent = austinData.laps;
    document.getElementById("turns").textContent = austinData.turns;
    document.getElementById("length").textContent = austinData.length;
    document.getElementById("qualifying").textContent = austinData.qualifying;
    document.getElementById("race-time").textContent = austinData.raceTime;
    document.getElementById("winner").textContent = austinData.winner;
    document.getElementById("winner-time").textContent = austinData.winnerTime;
    document.getElementById("avg-speed").textContent = austinData.avgSpeed;
    document.getElementById("winning-team").textContent = austinData.winningTeam;

    // Mise à jour de l'image du tracé
    const trackImage = document.querySelector(".track-img");
    trackImage.src = austinData.trackImage;
}

// Exécuter la fonction pour afficher les données dès que le script est chargé
window.onload = loadAustinData;
