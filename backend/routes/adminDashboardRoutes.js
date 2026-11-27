
const express = require("express");
const router = express.Router();

const User = require("../models/User");
const Item = require("../models/Item");
const Claim = require("../models/Claim");

const protect = require("../middleware/authMiddleware");
const admin = require("../middleware/adminMiddleware");

// ADMIN DASHBOARD
router.get("/", protect, admin, async (req, res) => {
    try {

        // Count total registered users
        const totalUsers = await User.countDocuments();

        // Count total lost items
        const totalLostItems = await Item.countDocuments({
            type: "lost"
        });

        // Count total found items
        const totalFoundItems = await Item.countDocuments({
            type: "found"
        });

        // Count total claims
        const totalClaims = await Claim.countDocuments();

        // Count pending claims
        const pendingClaims = await Claim.countDocuments({
            status: "pending"
        });

        // Count approved claims
        const approvedClaims = await Claim.countDocuments({
            status: "approved"
        });

        // Count rejected claims
        const rejectedClaims = await Claim.countDocuments({
            status: "rejected"
        });

        // Get recent items
        const recentItems = await Item.find()
            .populate("reportedBy", "name email")
            .sort({ createdAt: -1 })
            .limit(5);

        // Get recent claims
        const recentClaims = await Claim.find()
            .populate("item", "title type")
            .populate("claimedBy", "name email")
            .sort({ createdAt: -1 })
            .limit(5);

        res.status(200).json({
            message: "Admin dashboard data fetched successfully",

            statistics: {
                totalUsers,
                totalLostItems,
                totalFoundItems,
                totalClaims,
                pendingClaims,
                approvedClaims,
                rejectedClaims
            },

            recentItems,
            recentClaims
        });

    } catch (error) {
        res.status(500).json({
            message: "Failed to fetch admin dashboard",
            error: error.message
        });
    }
});

module.exports = router;
