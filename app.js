const express = require('express');
const app = express();
const PORT = 3000;

app.get('/', (req, res) => {
  res.send("Docker Hub + Git");
});

app.listen(PORT, '0.0.0.0', () => {
  console.log("Listening to PORT 3000");
});
