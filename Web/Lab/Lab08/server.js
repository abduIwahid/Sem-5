const express = require('express');
const app = express();

app.use(express.json());
app.use(express.static('public'));

// Activity 5: send student data as JSON
app.get('/students', (req, res) => {
    res.json([
        { name: "Baloch", age: 20, marks: 85 },
        { name: "Ahmed", age: 21, marks: 90 }
    ]);
});

// Activity 6: receive registration data
app.post('/register', (req, res) => {
    console.log("Name:", req.body.name, "Email:", req.body.email);
    res.json({ message: "Registration Successful" });
});

// Lab Task 1: receive product data and validate the price
app.post('/products', (req, res) => {
    const price = Number(req.body.price);
    if (!req.body.name || isNaN(price) || price <= 0) {
        return res.status(400).json({ message: "Invalid product data" });
    }
    res.json({ message: "Product uploaded successfully" });
});

app.listen(3000, () => console.log("Server running at http://localhost:3000"));
