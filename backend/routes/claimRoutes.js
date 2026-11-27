
const express = require("express");
const router = express.Router();

const Claim = require("../models/Claim");
const Item = require("../models/Item");

const protect = require("../middleware/authMiddleware");
const admin = require("../middleware/adminMiddleware");

// ========================================
// 1. STUDENT: SUBMIT A CLAIM
// ========================================

router.post("/:itemId", protect, async (req, res) => {
    try {
        const { message } = req.body;
        const { itemId } = req.params;

        if (!message || !message.trim()) {
            return res.status(400).json({
                message: "Please provide a claim message"
            });
        }

        const item = await Item.findById(itemId);

        if (!item) {
            return res.status(404).json({
                message: "Item not found"
            });
        }

        if (item.type !== "found") {
            return res.status(400).json({
                message: "You can only claim found items"
            });
        }

        if (item.status !== "open") {
            return res.status(400).json({
                message: "This item is not available for claiming"
            });
        }

        const existingClaim = await Claim.findOne({
            item: itemId,
            claimedBy: req.user.userId,
            status: "pending"
        });

        if (existingClaim) {
            return res.status(409).json({
                message: "You already submitted a claim for this item"
            });
        }

        const newClaim = await Claim.create({
            item: itemId,
            claimedBy: req.user.userId,
            message: message.trim()
        });

        res.status(201).json({
            message: "Claim submitted successfully",
            claim: newClaim
        });

    } catch (error) {
        res.status(500).json({
            message: "Failed to submit claim",
            error: error.message
        });
    }
});


// ========================================
// 2. ADMIN: VIEW ALL CLAIMS
// ========================================

router.get("/", protect, admin, async (req, res) => {
    try {
        const claims = await Claim.find()
            .populate("item")
            .populate("claimedBy", "name email")
            .sort({ createdAt: -1 });

        res.status(200).json({
            message: "Claims fetched successfully",
            count: claims.length,
            claims: claims
        });

    } catch (error) {
        res.status(500).json({
            message: "Failed to fetch claims",
            error: error.message
        });
    }
});


// ========================================
// 3. ADMIN: APPROVE OR REJECT A CLAIM
// ========================================

router.put("/:claimId", protect, admin, async (req, res) => {
    try {
        const { status } = req.body;
        const { claimId } = req.params;

        if (!["approved", "rejected"].includes(status)) {
            return res.status(400).json({
                message: "Status must be approved or rejected"
            });
        }

        const claim = await Claim.findById(claimId);

        if (!claim) {
            return res.status(404).json({
                message: "Claim not found"
            });
        }

        if (claim.status !== "pending") {
            return res.status(400).json({
                message: "This claim has already been reviewed"
            });
        }

        const item = await Item.findById(claim.item);

        if (!item) {
            return res.status(404).json({
                message: "Claimed item not found"
            });
        }

        if (status === "approved" && item.status !== "open") {
            return res.status(400).json({
                message: "This item is no longer available"
            });
        }

        claim.status = status;
        await claim.save();

        if (status === "approved") {
            await Item.findByIdAndUpdate(claim.item, {
                status: "claimed"
            });

            // Reject other pending claims for this item
            await Claim.updateMany(
                {
                    item: claim.item,
                    _id: { $ne: claim._id },
                    status: "pending"
                },
                {
                    status: "rejected"
                }
            );
        }

        res.status(200).json({
            message: `Claim ${status} successfully`,
            claim: claim
        });

    } catch (error) {
        res.status(500).json({
            message: "Failed to review claim",
            error: error.message
        });
    }
});

module.exports = router;
