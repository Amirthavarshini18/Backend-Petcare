const express = require('express');
const app = express();

app.get('/test', (req, res) => {
  res.json({ message: 'Simple test working!' });
});

app.listen(5001, () => {
  console.log('Simple test server running on port 5001');
});