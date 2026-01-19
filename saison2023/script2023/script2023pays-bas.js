// Stockage des données du circuit des Pays-Bas 2023
const paysBasData = {
    laps: 72,
    turns: 13,
    length: "4.259 km",
    qualifying: "1 min 10 s 567 (Max Verstappen)",
    raceTime: "1 min 13 s 837 (Fernando Alonso)",
    winner: "Max Verstappen",
    winnerTime: "2 h 24 min 04 s 411",
    avgSpeed: "127.679 km/h",
    winningTeam: "Redbull",
    trackImage: "../../image/gif/pays-bas.gif" // Image du tracé
};

// Fonction pour insérer les données dans le DOM
function loadPaysBasData() {
    // Sélection des éléments par ID
    document.getElementById("laps").textContent = paysBasData.laps;
    document.getElementById("turns").textContent = paysBasData.turns;
    document.getElementById("length").textContent = paysBasData.length;
    document.getElementById("qualifying").textContent = paysBasData.qualifying;
    document.getElementById("race-time").textContent = paysBasData.raceTime;
    document.getElementById("winner").textContent = paysBasData.winner;
    document.getElementById("winner-time").textContent = paysBasData.winnerTime;
    document.getElementById("avg-speed").textContent = paysBasData.avgSpeed;
    document.getElementById("winning-team").textContent = paysBasData.winningTeam;

    // Mise à jour de l'image du tracé
    const trackImage = document.querySelector(".track-img");
    trackImage.src = paysBasData.trackImage;
}

// Exécuter la fonction pour afficher les données dès que le script est chargé
window.onload = loadPaysBasData;
