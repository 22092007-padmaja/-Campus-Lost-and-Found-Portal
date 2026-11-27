
const express = require("express");
const router = express.Router();

const User = require("../models/User");
const Item = require("../models/Item");
const Claim = require("../models/Claim");

const protect = require("../middleware/authMiddleware");

// STUDENT DASHBOARD
router.get("/", protect, async (req, res) => {
    try {
        const userId = req.user.userId;

        // Get items reported by this student
        const reportedItems = await Item.find({
            reportedBy: userId
        }).sort({ createdAt: -1 });

        // Get claims submitted by this student
        const myClaims = await Claim.find({
            claimedBy: userId
        })
            .populate("item")
            .sort({ createdAt: -1 });

        // Calculate dashboard statistics
        const totalReportedItems = reportedItems.length;
        const totalClaims = myClaims.length;

        const pendingClaims = myClaims.filter(
            claim => claim.status === "pending"
        ).length;

        const approvedClaims = myClaims.filter(
            claim => claim.status === "approved"
        ).length;

        const rejectedClaims = myClaims.filter(
            claim => claim.status === "rejected"
        ).length;

        res.status(200).json({
            message: "Dashboard data fetched successfully",

            statistics: {
                totalReportedItems,
                totalClaims,
                pendingClaims,
                approvedClaims,
                rejectedClaims
            },

            reportedItems,
            myClaims
        });

    } catch (error) {
        res.status(500).json({
            message: "Failed to fetch dashboard data",
            error: error.message
        });
    }
});

module.exports = router;
