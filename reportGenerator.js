
// Fonction pour générer un rapport
function generateReport(name, scores) {

    // Calculer la moyenne
    const total = scores.reduce((sum, score) => sum + score, 0);

    const average = scores.length > 0
        ? total / scores.length
        : 0;

    // Déterminer le statut
    const status = average >= 10 ? "Réussite" : "Échec";

    // Retourner le rapport
    return `
----- RAPPORT DE L'ÉTUDIANT -----
Nom : ${name}
Notes : ${scores.join(", ")}
Moyenne : ${average.toFixed(2)}
Statut : ${status}
--------------------------------
`;
}

// Exporter la fonction
module.exports = generateReport;
