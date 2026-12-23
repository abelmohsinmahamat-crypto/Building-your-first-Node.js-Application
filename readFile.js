
// Importer le module intégré fs
const fs = require('fs');

// Lire le contenu du fichier
const content = fs.readFileSync('message.txt', 'utf8');

// Afficher le contenu dans la console
console.log(content);
