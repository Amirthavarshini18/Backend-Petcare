const express = require('express');
const cors = require('cors');

const app = express();

app.use(cors());
app.use(express.json());

app.get('/test', (req, res) => {
  res.json({ message: 'Minimal server working!' });
});

app.post('/api/v1/pets/add', (req, res) => {
  console.log('Pet data received:', req.body);
  res.json({ 
    status: 'Success', 
    message: 'Pet added successfully (minimal)',
    data: req.body 
  });
});

app.listen(5000, () => {
  console.log('✅ Minimal server running on port 5000');
  console.log('🔗 Test: http://localhost:5000/test');
});