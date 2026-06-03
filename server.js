const express = require('express');
const { getCustomers } = require('./db');
const app = express();
app.get('/', (req, res) => {
    res.send('Hello World!');
});
app.get('/customers', async (req, res) => {
    const data = await getCustomers();
    console.log(data);
    res.json(data);
});   
app.listen(process.env.PORT || 3000, () => {
    console.log('Server is running on port 3000');
});