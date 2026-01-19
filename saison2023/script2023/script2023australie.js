// Stockage des données du circuit d'Australie 2023
const australieData = {
    laps: 58,
    turns: 16,
    length: "5.278 km",
    qualifying: "1 min 16 s 732 (Max Verstappen)",
    raceTime: "1 min 20 s 235 (Sergio Perez)",
    winner: "Max Verstappen",
    winnerTime: "2 h 32 min 38 s 371",
    avgSpeed: "120.332 km/h",
    winningTeam: "Redbull",
    trackImage: "../../image/gif/australie.gif" // Image du tracé
};

// Fonction pour insérer les données dans le DOM
function loadAustralieData() {
    // Sélection des éléments par ID
    document.getElementById("laps").textContent = australieData.laps;
    document.getElementById("turns").textContent = australieData.turns;
    document.getElementById("length").textContent = australieData.length;
    document.getElementById("qualifying").textContent = australieData.qualifying;
    document.getElementById("race-time").textContent = australieData.raceTime;
    document.getElementById("winner").textContent = australieData.winner;
    document.getElementById("winner-time").textContent = australieData.winnerTime;
    document.getElementById("avg-speed").textContent = australieData.avgSpeed;
    document.getElementById("winning-team").textContent = australieData.winningTeam;

    // Mise à jour de l'image du tracé
    const trackImage = document.querySelector(".track-img");
    trackImage.src = australieData.trackImage;
}

// Charger les données dès que la page est prête
window.onload = loadAustralieData;
