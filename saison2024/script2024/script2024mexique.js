// Données du circuit du Mexique 2024
const mexicoData = {
    laps: 71,
    turns: 17,
    length: "4.304 km",
    qualifyingTime: "1 min 15 s 946 (Carlos Sainz Jr)",
    raceTime: "1 min 18 s 336 (Charles Leclerc)",
    winner: "Carlos Sainz Jr",
    winnerTime: "1 h 40 min 55 s 800",
    avgSpeedRace: "181.524 km/h",
    winningTeam: "Ferrari",
    trackImage: "../../image/gif/mexique.gif" // Image du tracé
};

// Fonction pour afficher les données
function displayMexicoData() {
    document.getElementById('laps').textContent = mexicoData.laps;
    document.getElementById('turns').textContent = mexicoData.turns;
    document.getElementById('length').textContent = mexicoData.length;
    document.getElementById('qualifying').textContent = mexicoData.qualifyingTime;
    document.getElementById('race-time').textContent = mexicoData.raceTime;
    
    document.getElementById('winner').textContent = mexicoData.winner;
    document.getElementById('winner-time').textContent = mexicoData.winnerTime;
    document.getElementById('avg-speed-race').textContent = mexicoData.avgSpeedRace;
    document.getElementById('winning-team').textContent = mexicoData.winningTeam;

    // Mise à jour de l'image du tracé
    const trackImage = document.querySelector(".track-img");
    trackImage.src = mexicoData.trackImage;
}

// Exécuter la fonction pour afficher les données dès que le script est chargé
displayMexicoData();
