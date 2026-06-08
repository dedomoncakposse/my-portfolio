const express = require('express');
const mysql = require('mysql2');
const app = express();

app.use(express.json());

const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: '2372BCSTmlmtgfkjhjr@',
    database: 'myapp'
});

db.connect(function(err) {
    if (err) {
        console.log('Database connection failed!', err);
    } else {
        console.log('Connected to MyQL database!');
    }
});

app.get('/', function(req, res) {
    res.send(`
        <html>
            <body style="font-family: Arial; text-align: center; padding: 50px;">
                <h1 style="color: darkblue;">Welcome to My Server</h1>
                <p>My first Node.js and Express server</p>
                <a href="/about">About</a>
                <a href="/contact">Contact</a>
            </body>
        </html>
        `);
});

app.get('/about', function(req, res) {
    res.send(`
        <html>
            <body style="font-family: Arial; text-align: center; padding: 50px;">
                <h1 style="color: darkblue;">About Me</h1>
                <p>I'm a fullStack Developer in Training!</p>
                <a href="/">Home</a>
            </body>
        </html>
        `);
});

app.get('/contact', function(req, res) {
    res.send(`
        <html>
            <body style="font-family: Arial; text-align: center; padding: 50px;">
               <h1 style="color: darkblue;">Contact Me</h1> 
               <p>Email: yourname@email.com</p> 
               <a href="/">Home</a>
            </body>
        </html>
        `);
});

app.get('/api/users', function(req, res) {
    db.query('SELECT * FROM users', function(err, results) {
        if (err) {
            res.json({ error: 'Database error' });
        } else {
            res.json(results);
        }
    });
});


app.get('/api/users/:id', function(req,res) {
    let id = req.params.id;
    db.query('SELECT * FROM users WHERE ID = ?', [id], function(err, results) {
        if (err) {
            res.json({error: 'Database error' });
        } else {
            res.json(results);
        }
    });
});

app.post('/api/users', function(req, res) {
    let name = req.body.name;
    let email = req.body.email;
    let password = req.body.password;

    db.query(
        'INSERT INTO users (name, email, password) VALUES (?, ?, ?)',
        [name, email, password],
        function(err, results) {
            if (err) {
                res.json({ error: 'Database error' });
            } else {
                res.json({ message: 'User created successfully!', id: results.insertId });
            }
        }
    );
});

app.listen(3000, function() {
    console.log('Server is running on port 3000');
});



