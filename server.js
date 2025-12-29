const express = require('express');
const { Pool } = require('pg');

const app = express();

const pool = new Pool({
    user: 'postgres',
    host: 'localhost',
    database: 'postgres',
    REDACTED,
    port: 5432,
});

app.get('/', (req, res) => {
    res.send('Backend is running');
});

app.get('/api/hello', (req, res) => {
    res.json({
        message: 'Hello from API',
        status: 'ok'
    });
});

app.get('/api/db-test', async (req, res) => {
    try {
        const result = await pool.query('SELECT NOW()');
        res.json(result.rows[0]);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Database error' });
    }
});

app.listen(3000, () => {
    console.log('Server running on port 3000');
});
