const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');
const app = express();


app.use(cors());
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
        console.log('Connected to MySQL database!');
    }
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

app.put('/api/users/:id', function(req, res) {
    let id = req.params.id;
    let name = req.body.name;
    let email = req.body.email;
    console.log('Updating user:', id, name, email);
    
    db.query(
        'UPDATE users SET name = ?, email = ? WHERE id = ?',
        [name, email, id],
        function(err, results) {
            if (err) {
                console.log('SQL Error', err);
                res.json({ error: 'Database error' });
            } else {
                console.log('Updat result:', results);
                res.json({ message: 'User updated successfully!' });
            }
        }
    );
});


app.delete('/api/users/:id',function(req, res) {
    let id = req.params.id;

    db.query(
        'DELETE FROM users WHERE id = ?', 
        [id],
        function(err, result) {
            if (err) {
                console.log('SQL Error:', err);
                res.json({ error: 'Database error' });
            } else {
                res.json({ message: 'User deleted successfully!' });
            }
        }
    );
});

app.listen(3000, function() {
    console.log('Server is running on port 3000');
});



