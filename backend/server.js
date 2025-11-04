// simple Express API
const express = require('express');
const os = require('os');
const app = express();
const port = process.env.PORT || 3001;

app.get('/api/health', (req, res) => res.json({ status: 'ok', host: os.hostname() }));
app.get('/api/hello', (req, res) => res.json({ message: 'Hello from backend', host: os.hostname() }));

app.listen(port, () => {
  console.log(`Backend listening on port ${port}`);
});
