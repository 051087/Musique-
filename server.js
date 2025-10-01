const express = require('express');
const cors = require('cors');
const fs = require('fs');
const app = express();

app.use(cors());
app.use(express.json());

// Fichiers JSON pour stocker les données
const USERS_FILE = './users.json';
const TRACKS_FILE = './tracks.json';

// Initialisation fichiers si inexistants
if (!fs.existsSync(USERS_FILE)) {
    fs.writeFileSync(USERS_FILE, JSON.stringify([
        { username: "Arl123", password: "ADMINARL123", isAdmin: true, online: false, isVIP: false }
    ]));
}
if (!fs.existsSync(TRACKS_FILE)) {
    fs.writeFileSync(TRACKS_FILE, JSON.stringify([
        { title: "Démo Song", url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3" }
    ]));
}

// Utils
const readJSON = file => JSON.parse(fs.readFileSync(file));
const writeJSON = (file, data) => fs.writeFileSync(file, JSON.stringify(data, null, 2));

// Authentification
app.post('/api/login', (req, res) => {
    const { username, password } = req.body;
    const users = readJSON(USERS_FILE);
    const user = users.find(u => u.username === username && u.password === password);
    if (!user) return res.status(401).json({ message: 'Identifiants incorrects' });
    user.online = true;
    writeJSON(USERS_FILE, users);
    res.json({ message: 'Connexion réussie', user });
});

app.post('/api/logout', (req, res) => {
    const { username } = req.body;
    const users = readJSON(USERS_FILE);
    const user = users.find(u => u.username === username);
    if (user) user.online = false;
    writeJSON(USERS_FILE, users);
    res.json({ message: 'Déconnexion réussie' });
});

// Utilisateurs
app.get('/api/users', (req, res) => {
    const users = readJSON(USERS_FILE);
    res.json(users);
});

app.post('/api/promote', (req, res) => {
    const { username } = req.body;
    const users = readJSON(USERS_FILE);
    const user = users.find(u => u.username === username);
    if (!user) return res.status(404).json({ message: "Utilisateur introuvable" });
    user.isAdmin = true;
    writeJSON(USERS_FILE, users);
    res.json({ message: `${username} est maintenant admin` });
});

// Musiques
app.get('/api/tracks', (req, res) => {
    const tracks = readJSON(TRACKS_FILE);
    res.json(tracks);
});

app.post('/api/tracks', (req, res) => {
    const { title, url } = req.body;
    const tracks = readJSON(TRACKS_FILE);
    tracks.push({ title, url });
    writeJSON(TRACKS_FILE, tracks);
    res.json({ message: "Musique ajoutée" });
});

// VIP
app.post('/api/vip', (req, res) => {
    const { username } = req.body;
    const users = readJSON(USERS_FILE);
    const user = users.find(u => u.username === username);
    if (!user) return res.status(404).json({ message: "Utilisateur introuvable" });
    user.isVIP = true;
    writeJSON(USERS_FILE, users);
    res.json({ message: "VIP activé" });
});

app.listen(4000, () => console.log("Serveur démarré sur http://localhost:4000"));
