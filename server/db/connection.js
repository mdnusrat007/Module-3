const mongoose = require('mongoose');

const uri = process.env.MONGODB_URI;

const databaseconnect= async () => {
  try {
    await mongoose.connect(uri);
    console.log(`connection established`);
  } catch (error) {
    console.log(` Error: ${error.message}`);
  }
};

module.exports = databaseconnect;