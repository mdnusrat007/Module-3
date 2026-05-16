require('dotenv').config();
const express = require('express');
const cors = require('cors');
const app = express();

//db connection
const databaseconnect= require('./db/connection');

const PORT = process.env.PORT || 5000;

// routes   
const userRoutes = require('./routes/Users');
const bookRoutes = require('./routes/Books');


// connect to Mongodb
databaseconnect();

// Middleware
app.use(cors());
app.use(express.json());

app.use('/api/users', userRoutes);
app.use('/api/books', bookRoutes);

// global error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ 
    success: false,
    message: 'Something went wrong!',
    error: err.message 
  });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({ 
    success: false,
    message: 'file not found!' 
  });
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});