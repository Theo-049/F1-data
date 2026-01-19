// Stockage des données du circuit de Belgique 2023
const belgiqueData = {
    laps: 44,
    turns: 20,
    length: "7.004 km",
    qualifying: "1 min 46 s 988 (Charles Leclerc)",
    raceTime: "1 min 47 s 305 (Lewis Hamilton)",
    winner: "Max Verstappen",
    winnerTime: "1 h 22 min 30 s 450",
    avgSpeed: "224.017 km/h",
    winningTeam: "Redbull",
    trackImage: "../../image/gif/belgique.gif" // Image du tracé
};

// Fonction pour insérer les données dans le DOM
function loadBelgiqueData() {
    // Sélection des éléments par ID
    document.getElementById("laps").textContent = belgiqueData.laps;
    document.getElementById("turns").textContent = belgiqueData.turns;
    document.getElementById("length").textContent = belgiqueData.length;
    document.getElementById("qualifying").textContent = belgiqueData.qualifying;
    document.getElementById("race-time").textContent = belgiqueData.raceTime;
    document.getElementById("winner").textContent = belgiqueData.winner;
    document.getElementById("winner-time").textContent = belgiqueData.winnerTime;
    document.getElementById("avg-speed").textContent = belgiqueData.avgSpeed;
    document.getElementById("winning-team").textContent = belgiqueData.winningTeam;

    // Mise à jour de l'image du tracé
    const trackImage = document.querySelector(".track-img");
    trackImage.src = belgiqueData.trackImage;
}

// Charger les données dès que la page est prête
window.onload = loadBelgiqueData;
