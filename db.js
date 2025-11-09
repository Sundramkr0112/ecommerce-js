const mongoose = require('mongoose');

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('MongoDB se connection jud gaya hai...');
  } catch (err) {
    console.error(err.message);
    // Galti hone par server band kar do
    process.exit(1);
  }
};

module.exports = connectDB;