// Stockage des données du circuit du Qatar 2023
const qatarData = {
    laps: 57,
    turns: 16,
    length: "5.280 km",
    qualifying: "1 min 23 s 778 (Max Verstappen)",
    raceTime: "1 min 24 s 319 (Max Verstappen)",
    winner: "Max Verstappen",
    winnerTime: "1 h 27 min 39 s 168",
    avgSpeed: "211.250 km/h",
    winningTeam: "Redbull",
    trackImage: "../../image/gif/qatar.gif" // Image du tracé
};

// Fonction pour insérer les données dans le DOM
function loadQatarData() {
    // Sélection des éléments par ID
    document.getElementById("laps").textContent = qatarData.laps;
    document.getElementById("turns").textContent = qatarData.turns;
    document.getElementById("length").textContent = qatarData.length;
    document.getElementById("qualifying").textContent = qatarData.qualifying;
    document.getElementById("race-time").textContent = qatarData.raceTime;
    document.getElementById("winner").textContent = qatarData.winner;
    document.getElementById("winner-time").textContent = qatarData.winnerTime;
    document.getElementById("avg-speed").textContent = qatarData.avgSpeed;
    document.getElementById("winning-team").textContent = qatarData.winningTeam;

    // Mise à jour de l'image du tracé
    const trackImage = document.querySelector(".track-img");
    trackImage.src = qatarData.trackImage;
}

// Exécuter la fonction pour afficher les données dès que le script est chargé
window.onload = loadQatarData;
