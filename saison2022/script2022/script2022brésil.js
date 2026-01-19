// Données du circuit du Brésil 2022
const bresilData = {
    laps: 71,
    turns: 15,
    length: "4.309 km",
    qualifyingTime: "1 min 11 s 674 (Kevin Magnussen)",
    raceTime: "1 min 13 s 785 (Georges Russell)",
    winner: "Georges Russell",
    winnerTime: "1 h 38 min 34 s 044",
    avgSpeedRace: "186,194 km/h",
    winningTeam: "Mercedes",
    trackImage: "../../image/gif/brésil.gif" // Image du tracé
};

// Fonction pour afficher les données
function displayBresilData() {
    document.getElementById('laps').textContent = bresilData.laps;
    document.getElementById('turns').textContent = bresilData.turns;
    document.getElementById('length').textContent = bresilData.length;
    document.getElementById('qualifying').textContent = bresilData.qualifyingTime;
    document.getElementById('race-time').textContent = bresilData.raceTime;
    document.getElementById('winner').textContent = bresilData.winner;
    document.getElementById('winner-time').textContent = bresilData.winnerTime;
    document.getElementById('avg-speed-race').textContent = bresilData.avgSpeedRace;
    document.getElementById('winning-team').textContent = bresilData.winningTeam;

    // Mise à jour de l'image du tracé
    const trackImage = document.querySelector(".track-img");
    trackImage.src = bresilData.trackImage;
}

// Exécuter la fonction pour afficher les données dès que le script est chargé
displayBresilData();
