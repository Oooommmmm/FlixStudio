console.log("Starting server.js!");

require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const bodyParser = require('body-parser');
const jwt = require('jsonwebtoken');
const User = require('./models/User');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(bodyParser.json());

// Connect to MongoDB
mongoose.connect(process.env.MONGO_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => console.log("Connected to MongoDB"))
.catch(err => console.error("MongoDB connection error:", err));

// Authentication middleware with debug logs
function authMiddleware(req, res, next) {
  console.log("Auth Header (raw):", req.headers.authorization);
  if (!req.headers.authorization) {
    console.log("No authorization header provided");
    return res.status(401).json({ message: "No token provided" });
  }
  const token = req.headers.authorization.split(' ')[1];
  console.log("Token extracted:", token);
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded;
    next();
  } catch (err) {
    console.log("JWT verification error:", err.message);
    res.status(401).json({ message: "Invalid token" });
  }
}

// Signup route
app.post('/api/signup', async (req, res) => {
  const { fullName, email, password } = req.body;
  try {
    const existingUser = await User.findOne({ email });
    if (existingUser) return res.status(400).json({ message: 'Email already registered' });

    const newUser = new User({ fullName, email, password });
    await newUser.save();

    const token = jwt.sign({ userId: newUser._id, email }, process.env.JWT_SECRET, { expiresIn: '1h' });
    res.status(201).json({ message: 'User registered', token, fullName });
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Login route
app.post('/api/login', async (req, res) => {
  const { email, password } = req.body;
  try {
    const user = await User.findOne({ email });
    if (!user) return res.status(400).json({ message: 'Invalid email or password' });

    const isMatch = await user.comparePassword(password);
    if (!isMatch) return res.status(400).json({ message: 'Invalid email or password' });

    const token = jwt.sign({ userId: user._id, email }, process.env.JWT_SECRET, { expiresIn: '1h' });
    res.status(200).json({ message: 'Login successful', token, fullName: user.fullName });
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

// User favorite routes
app.post('/api/user/favourite/:videoId', authMiddleware, async (req, res) => {
  const { videoId } = req.params;

  if (!Number.isInteger(Number(videoId))) {
    return res.status(400).json({ message: "Invalid video ID" });
  }

  try {
    const numId = Number(videoId);
    const user = await User.findById(req.user.userId);
    if (!user) return res.status(404).json({ message: "User not found" });

    if (!user.favourite.includes(numId)) {
      user.favourite.push(numId);
      await user.save();
    }

    res.json({ message: "Added to favorite" });
  } catch (err) {
    res.status(500).json({ message: "Failed to add favorite" });
  }
});

app.delete('/api/user/favourite/:videoId', authMiddleware, async (req, res) => {
  const { videoId } = req.params;
  try {
    const user = await User.findById(req.user.userId);
    if (!user) return res.status(404).json({ message: "User not found" });

    user.favourite = user.favourite.filter(id => id !== Number(videoId));
    await user.save();
    res.json({ message: "Removed from favorites" });
  } catch (err) {
    res.status(500).json({ message: "Failed to remove favorite" });
  }
});

// User wishlist routes
app.post('/api/user/wishlist/:videoId', authMiddleware, async (req, res) => {
  const { videoId } = req.params;

  if (!Number.isInteger(Number(videoId))) {
    return res.status(400).json({ message: "Invalid video ID" });
  }

  try {
    const numId = Number(videoId);
    const user = await User.findById(req.user.userId);
    if (!user) return res.status(404).json({ message: "User not found" });

    if (!user.wishlist.includes(numId)) {
      user.wishlist.push(numId);
      await user.save();
    }

    res.json({ message: "Added to wishlist" });
  } catch (err) {
    res.status(500).json({ message: "Failed to add to wishlist" });
  }
});

app.delete('/api/user/wishlist/:videoId', authMiddleware, async (req, res) => {
  const { videoId } = req.params;
  try {
    const user = await User.findById(req.user.userId);
    if (!user) return res.status(404).json({ message: "User not found" });

    user.wishlist = user.wishlist.filter(id => id !== Number(videoId));
    await user.save();
    res.json({ message: "Removed from wishlist" });
  } catch (err) {
    res.status(500).json({ message: "Failed to remove from wishlist" });
  }
});

// Get favorites and wishlist route
app.get('/api/user/items', authMiddleware, async (req, res) => {
  try {
    const user = await User.findById(req.user.userId);
    if (!user) return res.status(404).json({ message: "User not found" });

    res.json({
      favourites: user.favourite,
      wishlist: user.wishlist,
    });
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch user items" });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
