const mongoose = require('mongoose')

const dns = require('dns')
dns.setServers(["8.8.8.8", "1.1.1.1"])


const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log("Database Connected Successfully...");
  } catch (error) {
    console.error("Database Connection Failed:", error.message);
    process.exit(1);
  }
};

module.exports = connectDB