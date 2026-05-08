const express = require('express');
const mysql = require('mysql2');
const bodyParser = require('body-parser');

const app = express();
app.use(bodyParser.json());

const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: '', 
    database: 'PremierLeague'
});

db.connect((err) => {
    if (err) {
        console.error('Gagal connect database: ' + err.stack);
        return;
    }
    console.log('Database Terhubung!');
});

app.get('/klub', (req, res) => {
    db.query("SELECT * FROM Klasemen", (err, results) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json(results);
    });
});

app.post('/klub', (req, res) => {
    const data = req.body;
    const query = "INSERT INTO Klasemen SET ?";
    db.query(query, data, (err, results) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json({ 
            message: 'Data berhasil masuk!', 
            id: results.insertId 
        });
    });
});

app.listen(3000, () => {
    console.log('Server running on http://localhost:3000');
});
