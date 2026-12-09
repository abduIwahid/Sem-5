const express = require('express');
const app = express();

app.get('/', (req, res) => res.send('Welcome. <a href="/help">Help</a>'));

app.get('/help', (req, res) => {
    res.send('<h1>Help Page</h1><a href="/">Go to Index Page</a>');
});

app.get('/search', (req, res) => {
    console.log('Query received:', req.query);
    res.send([
        { name: 'Muhammad Umar', age: 15, marks: 93 },
        { name: 'Muhammad Tariq', age: 45, marks: 85 }
    ]);
});

app.use((req, res) => res.send('404 - Page Not Found'));

app.listen(3000, () => console.log('Server running at http://localhost:3000'));
