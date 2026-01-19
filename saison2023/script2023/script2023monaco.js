// Stockage des données du circuit de Monaco 2023
const monacoData = {
    laps: 78,
    turns: 18,
    length: "3.337 km",
    qualifying: "1 min 11 s 365 (Max Verstappen)",
    raceTime: "1 min 15 s 650 (Lewis Hamilton)",
    winner: "Max Verstappen",
    winnerTime: "1 h 48 min 51 s 980",
    avgSpeed: "143.453 km/h",
    winningTeam: "Redbull",
    trackImage: "../../image/gif/monaco.gif" // Image du tracé
};

// Fonction pour insérer les données dans le DOM
function loadMonacoData() {
    // Sélection des éléments par ID
    document.getElementById("laps").textContent = monacoData.laps;
    document.getElementById("turns").textContent = monacoData.turns;
    document.getElementById("length").textContent = monacoData.length;
    document.getElementById("qualifying").textContent = monacoData.qualifying;
    document.getElementById("race-time").textContent = monacoData.raceTime;
    document.getElementById("winner").textContent = monacoData.winner;
    document.getElementById("winner-time").textContent = monacoData.winnerTime;
    document.getElementById("avg-speed").textContent = monacoData.avgSpeed;
    document.getElementById("winning-team").textContent = monacoData.winningTeam;

    // Mise à jour de l'image du tracé
    const trackImage = document.querySelector(".track-img");
    trackImage.src = monacoData.trackImage;
}

// Charger les données dès que la page est prête
window.onload = loadMonacoData;
