// db.js
require('dotenv').config(); // Must load env first
const mongoose = require('mongoose');

const uri = process.env.MONGO_URI;
if (!uri) {
  console.error('MONGO_URI not set in environment. Exiting.');
  process.exit(1);
}

// Log only the host part (no credentials) to confirm which host is used
try {
  const hostOnly = new URL(uri.replace('mongodb+srv', 'http').replace('mongodb://', 'http://')).host;
  console.log('Attempting Mongo host:', hostOnly);
} catch (e) {
  console.log('Attempting Mongo connection (host parse failed)');
}

async function connectDB() {
  try {
    await mongoose.connect(uri); // no deprecated options needed for modern drivers
    console.log('MongoDB connected');
  } catch (err) {
    console.error('Error connecting to database:', err);
    // Exit if DB is required to run the app
    process.exit(1);
  }
}

module.exports = connectDB;
