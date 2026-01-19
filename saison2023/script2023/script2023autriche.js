// Stockage des données du circuit d'Autriche 2023
const autricheData = {
    laps: 71,
    turns: 10,
    length: "4.326 km",
    qualifying: "1 min 4 s 391 (Max Verstappen)",
    raceTime: "1 min 7 s 012 (Max Verstappen)",
    winner: "Max Verstappen",
    winnerTime: "1 h 25 min 33 s 607",
    avgSpeed: "214.902 km/h",
    winningTeam: "Redbull",
    trackImage: "../../image/gif/autriche.gif" // Image du tracé
};

// Fonction pour insérer les données dans le DOM
function loadAutricheData() {
    // Sélection des éléments par ID
    document.getElementById("laps").textContent = autricheData.laps;
    document.getElementById("turns").textContent = autricheData.turns;
    document.getElementById("length").textContent = autricheData.length;
    document.getElementById("qualifying").textContent = autricheData.qualifying;
    document.getElementById("race-time").textContent = autricheData.raceTime;
    document.getElementById("winner").textContent = autricheData.winner;
    document.getElementById("winner-time").textContent = autricheData.winnerTime;
    document.getElementById("avg-speed").textContent = autricheData.avgSpeed;
    document.getElementById("winning-team").textContent = autricheData.winningTeam;

    // Mise à jour de l'image du tracé
    const trackImage = document.querySelector(".track-img");
    trackImage.src = autricheData.trackImage;
}

// Charger les données dès que la page est prête
window.onload = loadAutricheData;
