// myApp.js
const express = require('express');
const helmet = require('helmet');

const app = express();

app.use(helmet()); // bật Helmet

// Route test
app.get('/', (req, res) => {
  res.send('Server đang chạy và Helmet đã được bật!');
});

module.exports = app;
