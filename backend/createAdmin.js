
const mongoose = require("mongoose");
const dotenv = require("dotenv");
const bcrypt = require("bcryptjs");

const User = require("./models/User");

dotenv.config();

const createAdmin = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);

        const email = "admin@campus.com";
        const password = "Admin@123";

        const existingAdmin = await User.findOne({ email });

        if (existingAdmin) {
            existingAdmin.role = "admin";
            await existingAdmin.save();

            console.log("Existing user updated to admin!");
        } else {
            const hashedPassword = await bcrypt.hash(password, 10);

            await User.create({
                name: "Campus Admin",
                email,
                password: hashedPassword,
                role: "admin"
            });

            console.log("Admin account created successfully!");
        }

    } catch (error) {
        console.log("Error:", error.message);
    } finally {
        await mongoose.disconnect();
    }
};

createAdmin();
