
// Importer notre module local
const generateReport = require('./reportGenerator');

// Données de l'étudiant
const name = "Mohsin";
const scores = [15, 12, 14, 16, 13];

// Générer le rapport
const report = generateReport(name, scores);

// Afficher le rapport
console.log(report);
