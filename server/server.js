require('dotenv').config();
const app = require('./app');
const { connectDB } = require('./config/db');

// Important: import models/index so associations are registered before sync
require('./models/index');

const PORT = process.env.PORT || 5000;

connectDB().then(() => {
  app.listen(PORT, () => {
    console.log(`\n🏦  NexBank Server running on http://localhost:${PORT}`);
    console.log(`📊  Environment : ${process.env.NODE_ENV}`);
    console.log(`🗄️   Database    : MySQL (${process.env.DB_NAME})\n`);
  });
});

process.on('uncaughtException', (err) => {
  if (err.code === 'EADDRINUSE') {
    console.log(`Port ${PORT} busy — retrying in 1s...`);
    setTimeout(() => {
      server.close();
      server.listen(PORT);
    }, 1000);
  }
});