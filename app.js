const express = require('express');
const app = express();

app.get('/', (req, res) => {
  res.json({ message: 'Jenkins pipeline demo API', status: 'ok' });
});

app.get('/health', (req, res) => {
  res.status(200).json({ health: 'up' });
});

if (require.main === module) {
  const PORT = process.env.PORT || 3000;
  app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
}

module.exports = app;
