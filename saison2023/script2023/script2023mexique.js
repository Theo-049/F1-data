// Stockage des données du circuit du Mexique 2023
const mexiqueData = {
    laps: 71,
    turns: 17,
    length: "4.304 km",
    qualifying: "1 min 17 s 168 (Charles Leclerc)",
    raceTime: "1 min 21 s 334 (Lewis Hamilton)",
    winner: "Max Verstappen",
    winnerTime: "2 h 02 min 30 s 814",
    avgSpeed: "149.544 km/h",
    winningTeam: "Redbull",
    trackImage: "../../image/gif/mexique.gif" // Image du tracé
};

// Fonction pour insérer les données dans le DOM
function loadMexiqueData() {
    // Sélection des éléments par ID
    document.getElementById("laps").textContent = mexiqueData.laps;
    document.getElementById("turns").textContent = mexiqueData.turns;
    document.getElementById("length").textContent = mexiqueData.length;
    document.getElementById("qualifying").textContent = mexiqueData.qualifying;
    document.getElementById("race-time").textContent = mexiqueData.raceTime;
    document.getElementById("winner").textContent = mexiqueData.winner;
    document.getElementById("winner-time").textContent = mexiqueData.winnerTime;
    document.getElementById("avg-speed").textContent = mexiqueData.avgSpeed;
    document.getElementById("winning-team").textContent = mexiqueData.winningTeam;

    // Mise à jour de l'image du tracé
    const trackImage = document.querySelector(".track-img");
    trackImage.src = mexiqueData.trackImage;
}

// Exécuter la fonction pour afficher les données dès que le script est chargé
window.onload = loadMexiqueData;
