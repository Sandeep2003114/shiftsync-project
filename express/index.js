const path = require('path');
const db = require('./database/db');
const express = require('express');
const app = express();

const jobsRoutes = require('./routes/jobsRoutes');
const shiftsRoutes = require('./routes/shiftsRoutes');

app.use((req, res, next) => {
    res.header('Access-Control-Allow-Origin', '*');
    res.header('Access-Control-Allow-Methods', 'GET,POST,DELETE,OPTIONS');
    res.header('Access-Control-Allow-Headers', 'Content-Type');

    if (req.method === 'OPTIONS') {
        return res.sendStatus(204);
    }

    next();
});

app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

const PORT = process.env.PORT || 3002;

app.use('/api/v1/jobs', jobsRoutes);
app.use('/api/v1/shifts', shiftsRoutes);

app.use((req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});