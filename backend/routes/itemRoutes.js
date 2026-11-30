
const express = require("express");
const router = express.Router();

const Item = require("../models/Item");
const protect = require("../middleware/authMiddleware");
const upload = require("../middleware/uploadMiddleware");

// =====================================
// REPORT A LOST OR FOUND ITEM
// =====================================

router.post("/", protect, (req, res, next) => {

    upload.single("image")(req, res, async function (error) {

        if (error) {
            return res.status(400).json({
                message: error.message
            });
        }

        try {

            const {
                title,
                description,
                category,
                location,
                type
            } = req.body;

            // Validate required fields
            if (!title || !description || !category || !location || !type) {
                return res.status(400).json({
                    message: "Please enter all required fields"
                });
            }

            // Validate item type
            if (!["lost", "found"].includes(type)) {
                return res.status(400).json({
                    message: "Type must be lost or found"
                });
            }

            // Save uploaded image path
            const image = req.file
                ? `/uploads/${req.file.filename}`
                : "";

            // Create item
            const newItem = await Item.create({

                title,
                description,
                category,
                location,
                type,
                image,
                reportedBy: req.user.userId

            });

            res.status(201).json({

                message: "Item reported successfully",
                item: newItem

            });

        } catch (error) {

            res.status(500).json({
                message: "Failed to report item",
                error: error.message
            });

        }

    });

});


// =====================================
// GET, SEARCH, FILTER AND SORT ITEMS
// =====================================

router.get("/",protect, async (req, res) => {

    try {

        const {
            keyword,
            category,
            location,
            type,
            sort
        } = req.query;

        let filter = {};

        // Keyword search
        if (keyword) {

            filter.$or = [
                {
                    title: {
                        $regex: keyword,
                        $options: "i"
                    }
                },
                {
                    description: {
                        $regex: keyword,
                        $options: "i"
                    }
                }
            ];

        }

        // Category filter
        if (category) {

            filter.category = {
                $regex: category,
                $options: "i"
            };

        }

        // Location filter
        if (location) {

            filter.location = {
                $regex: location,
                $options: "i"
            };

        }

        // Type filter
        if (type) {

            if (!["lost", "found"].includes(type.toLowerCase())) {

                return res.status(400).json({
                    message: "Type must be lost or found"
                });

            }

            filter.type = type.toLowerCase();

        }

        // Sorting validation
        if (sort && !["newest", "oldest"].includes(sort)) {

            return res.status(400).json({
                message: "Sort must be newest or oldest"
            });

        }

        // Newest first or oldest first
        const sortOrder = sort === "oldest" ? 1 : -1;

        const items = await Item.find(filter)
            .populate("reportedBy", "name email")
            .sort({ createdAt: sortOrder });

        res.status(200).json({

            message: "Items fetched successfully",
            count: items.length,
            items: items

        });

    } catch (error) {

        res.status(500).json({
            message: "Failed to fetch items",
            error: error.message
        });

    }

});

module.exports = router;
