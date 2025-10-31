// index.js
require('dotenv').config(); // ensure env loaded early
const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');

const connectDB = require('./db'); // import connect function
const userRoutes = require('./routes/userRoutes');
const taskRoutes = require('./routes/taskRoutes');

const app = express();
const PORT = process.env.PORT || 8000;

// Start DB then server
connectDB().then(() => {
  // Enable CORS
  app.use(cors()); // or configure origins as needed

  // Body parser
  app.use(bodyParser.json());

  // Routes
  app.use('/users', userRoutes);
  app.use('/tasks', taskRoutes);

  app.get('/', (req, res) => res.json({ message: 'Task Manager API is working!' }));

  app.listen(PORT, () => console.log(`Server is running on port ${PORT}.`));
});
