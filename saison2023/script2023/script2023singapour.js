// Stockage des données du circuit de Singapour 2023
const singaporeData = {
    laps: 62,
    turns: 19,
    length: "4.940 km",
    qualifying: "1 min 30 s 984 (Carlos Sainz Jr)",
    raceTime: "1 min 35 s 867 (Lewis Hamilton)",
    winner: "Carlos Sainz Jr",
    winnerTime: "1 h 46 min 37 s 418",
    avgSpeed: "172.274 km/h",
    winningTeam: "Ferrari",
    trackImage: "../../image/gif/singapour.gif" // Image du tracé
};

// Fonction pour insérer les données dans le DOM
function loadSingaporeData() {
    // Sélection des éléments par ID
    document.getElementById("laps").textContent = singaporeData.laps;
    document.getElementById("turns").textContent = singaporeData.turns;
    document.getElementById("length").textContent = singaporeData.length;
    document.getElementById("qualifying").textContent = singaporeData.qualifying;
    document.getElementById("race-time").textContent = singaporeData.raceTime;
    document.getElementById("winner").textContent = singaporeData.winner;
    document.getElementById("winner-time").textContent = singaporeData.winnerTime;
    document.getElementById("avg-speed").textContent = singaporeData.avgSpeed;
    document.getElementById("winning-team").textContent = singaporeData.winningTeam;

    // Mise à jour de l'image du tracé
    const trackImage = document.querySelector(".track-img");
    trackImage.src = singaporeData.trackImage;
}

// Exécuter la fonction pour afficher les données dès que le script est chargé
window.onload = loadSingaporeData;
