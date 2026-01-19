// Stockage des données du circuit du Brésil 2023
const brazilData = {
    laps: 71,
    turns: 15,
    length: "4.309 km",
    qualifying: "1 min 10 s 727 (Max Verstappen)",
    raceTime: "1 min 12 s 486 (Lando Norris)",
    winner: "Max Verstappen",
    winnerTime: "1 h 56 min 48 s 894",
    avgSpeed: "157.109 km/h",
    winningTeam: "Redbull",
    trackImage: "../../image/gif/brésil.gif" // Image du tracé
};

// Fonction pour insérer les données dans le DOM
function loadBrazilData() {
    // Sélection des éléments par ID
    document.getElementById("laps").textContent = brazilData.laps;
    document.getElementById("turns").textContent = brazilData.turns;
    document.getElementById("length").textContent = brazilData.length;
    document.getElementById("qualifying").textContent = brazilData.qualifying;
    document.getElementById("race-time").textContent = brazilData.raceTime;
    document.getElementById("winner").textContent = brazilData.winner;
    document.getElementById("winner-time").textContent = brazilData.winnerTime;
    document.getElementById("avg-speed").textContent = brazilData.avgSpeed;
    document.getElementById("winning-team").textContent = brazilData.winningTeam;

    // Mise à jour de l'image du tracé
    const trackImage = document.querySelector(".track-img");
    trackImage.src = brazilData.trackImage;
}

// Exécuter la fonction pour afficher les données dès que le script est chargé
window.onload = loadBrazilData;
