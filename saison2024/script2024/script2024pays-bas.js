// Données du circuit des Pays-Bas 2024
const netherlandsData = {
    laps: 72,
    turns: 13,
    length: "4.259 km",
    qualifyingTime: "1 min 9 s 673 (Lando Norris)",
    raceTime: "1 min 13 s 817 (Lando Norris)",
    winner: "Lando Norris",
    winnerTime: "1 h 30 min 45 s 519",
    avgSpeedRace: "202,683 km/h",
    winningTeam: "Mclaren",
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
