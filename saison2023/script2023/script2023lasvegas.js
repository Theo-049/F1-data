// Stockage des données du circuit de Las Vegas 2023
const lasVegasData = {
    laps: 50,
    turns: 17,
    length: "6.201 km",
    qualifying: "1 min 32 s 726 (Charles Leclerc)",
    raceTime: "1 min 35 s 490 (Oscar Piastri)",
    winner: "Max Verstappen",
    winnerTime: "1 h 29 min 8 s 289",
    avgSpeed: "208.637 km/h",
    winningTeam: "Redbull",
    trackImage: "../../image/gif/lasvegas.gif" // Image du tracé
};

// Fonction pour insérer les données dans le DOM
function loadLasVegasData() {
    // Sélection des éléments par ID
    document.getElementById("laps").textContent = lasVegasData.laps;
    document.getElementById("turns").textContent = lasVegasData.turns;
    document.getElementById("length").textContent = lasVegasData.length;
    document.getElementById("qualifying").textContent = lasVegasData.qualifying;
    document.getElementById("race-time").textContent = lasVegasData.raceTime;
    document.getElementById("winner").textContent = lasVegasData.winner;
    document.getElementById("winner-time").textContent = lasVegasData.winnerTime;
    document.getElementById("avg-speed").textContent = lasVegasData.avgSpeed;
    document.getElementById("winning-team").textContent = lasVegasData.winningTeam;

    // Mise à jour de l'image du tracé
    const trackImage = document.querySelector(".track-img");
    trackImage.src = lasVegasData.trackImage;
}

// Exécuter la fonction pour afficher les données dès que le script est chargé
window.onload = loadLasVegasData;
