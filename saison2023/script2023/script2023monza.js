// Stockage des données du circuit de Monza 2023
const monzaData = {
    laps: 53,
    turns: 10,
    length: "5.793 km",
    qualifying: "1 min 20 s 294 (Carlos Sainz Jr)",
    raceTime: "1 min 25 s 072 (Oscar Piastri)",
    winner: "Max Verstappen",
    winnerTime: "1 h 13 min 41 s 143",
    avgSpeed: "240.318 km/h",
    winningTeam: "Redbull",
    trackImage: "../../image/gif/monza.gif" // Image du tracé
};

// Fonction pour insérer les données dans le DOM
function loadMonzaData() {
    // Sélection des éléments par ID
    document.getElementById("laps").textContent = monzaData.laps;
    document.getElementById("turns").textContent = monzaData.turns;
    document.getElementById("length").textContent = monzaData.length;
    document.getElementById("qualifying").textContent = monzaData.qualifying;
    document.getElementById("race-time").textContent = monzaData.raceTime;
    document.getElementById("winner").textContent = monzaData.winner;
    document.getElementById("winner-time").textContent = monzaData.winnerTime;
    document.getElementById("avg-speed").textContent = monzaData.avgSpeed;
    document.getElementById("winning-team").textContent = monzaData.winningTeam;

    // Mise à jour de l'image du tracé
    const trackImage = document.querySelector(".track-img");
    trackImage.src = monzaData.trackImage;
}

// Exécuter la fonction pour afficher les données dès que le script est chargé
window.onload = loadMonzaData;
