// Données du circuit des Pays-Bas 2022
const netherlandsData = {
    laps: 72,
    turns: 13,
    length: "4.259 km",
    qualifyingTime: "1 min 10 s 342 (Max Verstappen)",
    raceTime: "1 min 13 s 652 (Max Verstappen)",
    winner: "Max Verstappen",
    winnerTime: "1 h 36 min 42 s 773",
    avgSpeedRace: "190,204 km/h",
    winningTeam: "Redbull",
    trackImage: "../../image/gif/pays-bas.gif" // Image du tracé
};

// Fonction pour afficher les données
function displayNetherlandsData() {
    document.getElementById('laps').textContent = netherlandsData.laps;
    document.getElementById('turns').textContent = netherlandsData.turns;
    document.getElementById('length').textContent = netherlandsData.length;
    document.getElementById('qualifying').textContent = netherlandsData.qualifyingTime;
    document.getElementById('race-time').textContent = netherlandsData.raceTime;
    document.getElementById('winner').textContent = netherlandsData.winner;
    document.getElementById('winner-time').textContent = netherlandsData.winnerTime;
    document.getElementById('avg-speed-race').textContent = netherlandsData.avgSpeedRace;
    document.getElementById('winning-team').textContent = netherlandsData.winningTeam;

    // Mise à jour de l'image du tracé
    const trackImage = document.querySelector(".track-img");
    trackImage.src = netherlandsData.trackImage;
}

// Exécuter la fonction pour afficher les données dès que le script est chargé
displayNetherlandsData();
