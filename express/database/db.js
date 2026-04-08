const sqlite3 = require('sqlite3').verbose();
const fs = require('fs');
const path = require('path');

const dbPath = path.join(__dirname, 'shift-sync.db');
const sqlPath = path.join(__dirname, '../../database-setup.sql');

const db = new sqlite3.Database(dbPath, (err) => {
    if (err) {
        console.error('Database connection error:', err.message);
    } else {
        console.log('Connected to SQLite database');

        const sql = fs.readFileSync(sqlPath, 'utf8');
        db.exec(sql, (err) => {
            if (err) {
                console.error('Error running SQL:', err.message);
            } else {
                console.log('Tables created successfully');
            }
        });
    }
});

module.exports = db;