const express = require('express');
const app = express();

app.get('/', (req, res) => res.send('Welcome to my Home Page'));
app.get('/about', (req, res) => res.send('About Us Page'));
app.get('/contact', (req, res) => res.send('Contact Us Page'));

app.listen(3000, () => console.log('Server running at http://localhost:3000'));
