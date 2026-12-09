const express = require('express');
const app = express();

app.get('/register', (req, res) => res.sendFile(__dirname + '/Register.html'));

app.get('/sending', (req, res) => res.send(req.query));

app.listen(3000, () => console.log('Server running at http://localhost:3000'));
