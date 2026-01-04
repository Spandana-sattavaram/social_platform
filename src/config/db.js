const mongoose = require("mongoose");

const connectDB = async () => {
  try {
    const user = process.env.DB_USER;
    const pass = encodeURIComponent(process.env.DB_PASS);
    const host = process.env.CLUSTER_HOST;   // <- MUST NOT BE undefined
    const dbName = process.env.MONGO_DB_NAME;

    const uri = `mongodb+srv://${user}:${pass}@${host}/${dbName}?retryWrites=true&w=majority`;

    await mongoose.connect(uri);
    console.log("MongoDB connected");
  } catch (err) {
    console.error("DB connection failed", err);
    process.exit(1);
  }
};

module.exports = connectDB;
