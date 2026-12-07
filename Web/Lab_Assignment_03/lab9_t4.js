const express = require('express');
const app = express();

const nav = `
    <nav>
        <a href="/">Home</a> |
        <a href="/about">About</a> |
        <a href="/services">Services</a>
    </nav>
`;

app.get('/', (req, res) => {
    res.send(nav + '<h1>Home Page</h1><p>Welcome to our website.</p>');
});

app.get('/about', (req, res) => {
    res.send(nav + '<h1>About Page</h1><p>We are students of Web Technologies at COMSATS.</p>');
});

app.get('/services', (req, res) => {
    res.send(nav + '<h1>Services Page</h1><p>We build web applications using Node.js and Express.</p>');
});

app.listen(3000, () => console.log('Server running at http://localhost:3000'));
