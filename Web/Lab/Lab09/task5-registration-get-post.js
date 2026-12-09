const express = require('express');
const app = express();

app.use(express.urlencoded({ extended: true }));

app.get('/', (req, res) => {
    res.send(`
        <h1>Registration Form (GET)</h1>
        <form action="/sending-get" method="get">
            Name: <input type="text" name="name"><br><br>
            Email: <input type="email" name="email"><br><br>
            <input type="submit" value="Submit with GET">
        </form>
        <h1>Registration Form (POST)</h1>
        <form action="/sending-post" method="post">
            Name: <input type="text" name="name"><br><br>
            Email: <input type="email" name="email"><br><br>
            <input type="submit" value="Submit with POST">
        </form>
    `);
});

// Data received through the URL query string
app.get('/sending-get', (req, res) => res.send(req.query));

// Data received through the request body (urlencoded middleware)
app.post('/sending-post', (req, res) => res.send(req.body));

app.listen(3000, () => console.log('Server running at http://localhost:3000'));
