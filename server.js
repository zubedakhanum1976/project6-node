const express = require('express');
const sql = require('mssql');
const { getCustomers, config } = require('./db');

const app = express();

app.use(express.static('dashboard'));

app.get('/', (req, res) => {
    res.send('Hello World!');
});

app.get('/customers', async (req, res) => {
    try {
        const data = await getCustomers();
        res.json(data);
    } catch (err) {
        console.error("CUSTOMERS ERROR:", err);
        res.status(500).send('Error fetching customers');
    }
});

app.get('/sales', async (req, res) => {
    try {
        let pool = await sql.connect(config);
        let result = await pool.request().query('SELECT * FROM Sales');
        res.json(result.recordset);
    } catch (err) {
        console.error("SALES ERROR:", err);
        res.status(500).send('Error fetching sales');
    }
});

app.listen(process.env.PORT || 3000, () => {
    console.log('Server is running on port 3000');
});
