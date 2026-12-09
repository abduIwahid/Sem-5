const express = require('express');
const app = express();

app.use(express.json());

const users = [];

// Router with its own middleware
const router = express.Router();
router.use((req, res, next) => {
    console.log('Middleware for users router');
    next();
});

router.get('/', (req, res) => res.json(users));

router.post('/', (req, res) => {
    users.push(req.body);
    res.status(201).json(req.body);
});

app.use('/users', router);

app.listen(3000, () => console.log('Server running at http://localhost:3000'));
