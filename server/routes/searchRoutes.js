import express from "express";
import axios from "axios";
import Search from "../models/Search.js"; // create next
import dotenv from "dotenv";

dotenv.config();
const router = express.Router();

router.post("/", async (req, res) => {
  try {
    const { term, userId } = req.body;
    if (!term) return res.status(400).json({ message: "Search term required" });

    // Call Unsplash API
    const response = await axios.get("https://api.unsplash.com/search/photos", {
      params: { query: term, per_page: 20 },
      headers: {
        Authorization: `Client-ID ${process.env.UNSPLASH_ACCESS_KEY}`,
      },
    });

    // Store the search in MongoDB
    await Search.create({
      userId: userId || "guest", // temporary until OAuth is added
      term,
      timestamp: new Date(),
    });

    // Send image results
    res.json({
      term,
      results: response.data.results.map((img) => ({
        id: img.id,
        url: img.urls.small,
        description: img.alt_description,
      })),
    });
  } catch (error) {
    console.error("Unsplash API Error:", error.message);
    res.status(500).json({ message: "Error fetching images" });
  }
});

// 🧾 Get user search history
router.get("/history/:userId", async (req, res) => {
  try {
    const { userId } = req.params;
    const searches = await Search.find({ userId })
      .sort({ timestamp: -1 })
      .limit(20);
    res.json(searches);
  } catch (error) {
    console.error("Error fetching history:", error.message);
    res.status(500).json({ message: "Error fetching history" });
  }
});


export default router;
