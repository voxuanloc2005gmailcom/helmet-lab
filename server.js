// server.js
console.log("Node đang bắt đầu chạy server...");

const app = require('./myApp');
const port = 3000;

app.listen(port, () => {
  console.log(`Server is running at http://localhost:${port}`);
});
