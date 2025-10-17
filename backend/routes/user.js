const express = require("express");
const mongoose = require("mongoose");
const router = express.Router();
const User = require("../models/User");
const authMiddleware = require("../middlewares/auth"); // Your auth middleware path

// Add to favorite route
router.post("/favourite/:videoId", authMiddleware, async (req, res) => {
  try {
    const { videoId } = req.params;
    const objectId = mongoose.Types.ObjectId(videoId);
    const user = await User.findById(req.user.userId);
    if (!user) {
      console.log("User not found");
      return res.status(404).json({ message: "User not found" });
    }

    if (!user.favourite.map(x => String(x)).includes(String(videoId))) {
      user.favourite.push(objectId);
      await user.save();
    }
    res.json({ message: "Added to favorites" });
  } catch (err) {
    console.error("Favorite error:", err);
    res.status(500).json({ message: "Failed to add favorite: " + err.message });
  }
});

// Export the router
module.exports = router;
