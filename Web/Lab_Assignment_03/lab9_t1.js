const express = require('express');
const app = express();

const posts = [
    { id: 1, title: 'Introduction to Express', body: 'Express is a minimal web framework for Node.js.' },
    { id: 2, title: 'Understanding Middleware', body: 'Middleware functions run between the request and the response.' },
    { id: 3, title: 'Building REST APIs', body: 'REST APIs use HTTP methods to perform operations on resources.' }
];

app.get('/', (req, res) => {
    let html = '<h1>My Blog</h1>';
    posts.forEach(post => {
        html += `<p><a href="/post/${post.id}">${post.title}</a></p>`;
    });
    html += '<p><a href="/contact">Contact</a></p>';
    res.send(html);
});

app.get('/post/:id', (req, res) => {
    const post = posts.find(p => p.id === Number(req.params.id));
    if (!post) return res.status(404).send('Post not found');
    res.send(`<h1>${post.title}</h1><p>${post.body}</p><a href="/">Back to Home</a>`);
});

app.get('/contact', (req, res) => {
    res.send(`
        <h1>Contact</h1>
        <form>
            Name: <input type="text" name="name"><br><br>
            Feedback: <input type="text" name="feedback"><br><br>
            <input type="submit" value="Send Feedback">
        </form>
        <a href="/">Back to Home</a>
    `);
});

app.listen(3000, () => console.log('Server running at http://localhost:3000'));
