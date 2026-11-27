const cors = require("cors");
const express = require("express");
const dotenv = require("dotenv");
const connectDB = require("./config/db");
const path = require("path");
// Import routes
const authRoutes = require("./routes/authRoutes");
const itemRoutes = require("./routes/itemRoutes");
const claimRoutes = require("./routes/claimRoutes");
const protect = require("./middleware/authMiddleware");
const dashboardRoutes = require("./routes/dashboardRoutes");
const adminDashboardRoutes =
    require("./routes/adminDashboardRoutes");
dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());
const PORT = process.env.PORT || 5000;

// Middleware
app.use(express.json());
app.use("/uploads", express.static(path.join(__dirname, "uploads")));
// Authentication routes
app.use("/api/auth", authRoutes);

// Lost and Found item routes
app.use("/api/items", itemRoutes);
app.use("/api/claims", claimRoutes);
app.use("/api/dashboard", dashboardRoutes);
app.use("/api/admin/dashboard", adminDashboardRoutes);
// Home API
app.get("/", (req, res) => {
    res.send("Campus Lost and Found Portal Backend is Running!");
});

// Test API
app.get("/api/test", (req, res) => {
    res.json({
        message: "Backend API is working successfully",
        status: "Success"
    });
});

// Protected API
app.get("/api/protected", protect, (req, res) => {
    res.json({
        message: "Welcome! You accessed a protected API.",
        user: req.user
    });
});

// Start server
const startServer = async () => {
    await connectDB();

    app.listen(PORT, () => {
        console.log(`Server running on port ${PORT}`);
    });
};

startServer();
