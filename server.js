const express = require('express');
const bodyParser = require('body-parser');
const app = express();
const PORT = process.env.PORT || 3000;

// Middleware to parse JSON bodies (for POST requests)
app.use(bodyParser.json());

// Serve static files from the "public" directory
app.use(express.static('public'));

// Basic Route
app.get('/', (req, res) => {
  res.send('Welcome to the web app!');
});

// Start server
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
