
// Importer Nodemailer
const nodemailer = require('nodemailer');

// Créer le transporteur SMTP
const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
        user: process.env.GMAIL_USER,
        pass: process.env.GMAIL_APP_PASSWORD
    }
});

// Définir les options de l'e-mail
const mailOptions = {
    from: process.env.GMAIL_USER,
    to: 'abelmohsinmahamat@gmail.com',
    subject: 'Test Node.js Nodemailer',
    text: 'Hello! This email was sent using Node.js and Nodemailer.'
};

// Envoyer l'e-mail
transporter.sendMail(mailOptions, (error, info) => {
    if (error) {
        console.log('Erreur:', error);
    } else {
        console.log('Email envoyé avec succès!');
        console.log('Réponse:', info.response);
    }
});
