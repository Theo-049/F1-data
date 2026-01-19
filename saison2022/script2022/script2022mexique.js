// Données du circuit du Mexique 2022
const mexiqueData = {
    laps: 71,
    turns: 17,
    length: "4.304 km",
    qualifyingTime: "1 min 17 s 775 (Max Verstappen)",
    raceTime: "1 min 20 s 153 (Georges Russell)",
    winner: "Max Verstappen",
    winnerTime: "1 h 38 min 36 s 729",
    avgSpeedRace: "185,791 km/h",
    winningTeam: "Redbull",
    trackImage: "../../image/gif/mexique.gif" // Image du tracé
};

// Fonction pour afficher les données
function displayMexiqueData() {
    document.getElementById('laps').textContent = mexiqueData.laps;
    document.getElementById('turns').textContent = mexiqueData.turns;
    document.getElementById('length').textContent = mexiqueData.length;
    document.getElementById('qualifying').textContent = mexiqueData.qualifyingTime;
    document.getElementById('race-time').textContent = mexiqueData.raceTime;
    document.getElementById('winner').textContent = mexiqueData.winner;
    document.getElementById('winner-time').textContent = mexiqueData.winnerTime;
    document.getElementById('avg-speed-race').textContent = mexiqueData.avgSpeedRace;
    document.getElementById('winning-team').textContent = mexiqueData.winningTeam;

    // Mise à jour de l'image du tracé
    const trackImage = document.querySelector(".track-img");
    trackImage.src = mexiqueData.trackImage;
}

// Exécuter la fonction pour afficher les données dès que le script est chargé
displayMexiqueData();
