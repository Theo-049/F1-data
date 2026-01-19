// Stockage des données du circuit de Barcelone 2023
const barceloneData = {
    laps: 66,
    turns: 16,
    length: "4.657 km",
    qualifying: "1'12.272 (Max Verstappen)",
    raceTime: "1 min 16 s 330 (Max Verstappen)",
    winner: "Max Verstappen",
    winnerTime: "1:27'57.940",
    avgSpeed: "209.560 km/h",
    winningTeam: "Redbull",
    trackImage: "../../image/gif/barcelone.gif" // Image du tracé
};

// Fonction pour insérer les données dans le DOM
function loadBarceloneData() {
    // Sélection des éléments par ID
    document.getElementById("laps").textContent = barceloneData.laps;
    document.getElementById("turns").textContent = barceloneData.turns;
    document.getElementById("length").textContent = barceloneData.length;
    document.getElementById("qualifying").textContent = barceloneData.qualifying;
    document.getElementById("race-time").textContent = barceloneData.raceTime;
    document.getElementById("winner").textContent = barceloneData.winner;
    document.getElementById("winner-time").textContent = barceloneData.winnerTime;
    document.getElementById("avg-speed").textContent = barceloneData.avgSpeed;
    document.getElementById("winning-team").textContent = barceloneData.winningTeam;

    // Mise à jour de l'image du tracé
    const trackImage = document.querySelector(".track-img");
    trackImage.src = barceloneData.trackImage;
}

// Charger les données dès que la page est prête
window.onload = loadBarceloneData;
