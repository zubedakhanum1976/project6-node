const sql = require('mssql');

const config = {
    user: 'sqladmin',
    password: 'Zubeda12345!',   // FIXED spelling
    server: 'zubeda-sql-server.database.windows.net',
    database: 'DemoDB',
    options: {
        encrypt: true,
        trustServerCertificate: false
    }
};

async function getCustomers() {
    try {
        let pool = await sql.connect(config);
        let result = await pool.request().query('SELECT * FROM Customers');
        return result.recordset;
    } catch (err) {
        console.error('SQL error:', err);
    }
}

module.exports = { getCustomers, config };

