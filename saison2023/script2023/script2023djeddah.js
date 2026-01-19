// Stockage des données du circuit de Djeddah 2023
const djeddahData = {
    laps: 50,
    turns: 27,
    length: "6.174 km",
    qualifying: "1 min 31 s 906 (Max Verstappen)",
    raceTime: "1 min 28 s 265 (Sergio Perez)",
    winner: "Sergio Perez",
    winnerTime: "1 h 21 min 14 s 894",
    avgSpeed: "227.783 km/h",
    winningTeam: "Redbull",
    trackImage: "../../image/gif/djeddah.gif", // Image du tracé
    qualifyingTime: "1 min 31 s 906", // Temps du gagnant des qualifications
    winnerTimeRace: "1 min 28 s 265" // Temps du gagnant de la course
};

// Fonction pour insérer les données dans le DOM
function loadDjeddahData() {
    // Sélection des éléments par ID
    document.getElementById("laps").textContent = djeddahData.laps;
    document.getElementById("turns").textContent = djeddahData.turns;
    document.getElementById("length").textContent = djeddahData.length;
    document.getElementById("qualifying").textContent = djeddahData.qualifying;
    document.getElementById("race-time").textContent = djeddahData.raceTime;
    document.getElementById("winner").textContent = djeddahData.winner;
    document.getElementById("winner-time").textContent = djeddahData.winnerTime;
    document.getElementById("avg-speed").textContent = djeddahData.avgSpeed;
    document.getElementById("winning-team").textContent = djeddahData.winningTeam;
    
    // Mise à jour des informations sur les gagnants
    document.getElementById("winner-time-race").textContent = djeddahData.winnerTimeRace;
    document.getElementById("qualifying-time").textContent = djeddahData.qualifyingTime;

    // Mise à jour de l'image du tracé
    const trackImage = document.querySelector(".track-img");
    trackImage.src = djeddahData.trackImage;
}

// Charger les données dès que la page est prête
window.onload = loadDjeddahData;
