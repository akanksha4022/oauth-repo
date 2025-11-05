import express from "express";
import Search from "../models/Search.js";

const router = express.Router();

// GET /api/top-searches
router.get("/", async (req, res) => {
  try {
    // Aggregate top 5 search terms
    const topSearches = await Search.aggregate([
      {
        $group: {
          _id: "$term",
          count: { $sum: 1 },
        },
      },
      { $sort: { count: -1 } },
      { $limit: 5 },
    ]);

    res.json(topSearches); // [{_id: "cats", count: 12}, ...]
  } catch (err) {
    console.error("Error fetching top searches:", err);
    res.status(500).json({ message: "Failed to fetch top searches" });
  }
});

export default router;
