const express = require('express');
const app = express();

app.use(express.urlencoded({ extended: true }));

// Request logging middleware
app.use((req, res, next) => {
    console.log(`${req.method} ${req.url}`);
    next();
});

app.get('/user/:id', (req, res) => res.send(`User ID: ${req.params.id}`));

app.get('/search', (req, res) => {
    const term = req.query.term || 'No term provided';
    res.send(`Search Results for: ${term}`);
});

app.post('/submit', (req, res) => {
    const { name, email } = req.body;
    res.send(`Name: ${name}, Email: ${email}`);
});

app.listen(3000, () => console.log('Server running at http://localhost:3000'));
