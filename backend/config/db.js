
const mongoose = require("mongoose");

const connectDB = async () => {
    try {
        console.log("Connecting to MongoDB Atlas...");

        await mongoose.connect(process.env.MONGO_URI, {
            serverSelectionTimeoutMS: 15000,
            connectTimeoutMS: 15000
        });

        console.log("MongoDB Connected Successfully!");

    } catch (error) {
        console.error("MongoDB Connection Failed!");
        console.error("Error name:", error.name);
        console.error("Error message:", error.message);

        if (error.reason) {
            console.error("Error details:", error.reason);
        }

        process.exit(1);
    }
};

module.exports = connectDB;
