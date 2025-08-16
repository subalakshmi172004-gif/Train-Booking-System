// server.js
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const bcrypt = require("bcryptjs"); // ✅ Import bcrypt

const app = express();
app.use(cors());
app.use(express.json());

// ================= MongoDB Connection =================
mongoose
  .connect(
    "mongodb+srv://suba:98yLvWnb8MsC7kiU@cluster0.hfi7wt2.mongodb.net/trainBookingDB?retryWrites=true&w=majority&appName=Cluster0",
    { useNewUrlParser: true, useUnifiedTopology: true }
  )
  .then(() => console.log("✅ Connected to MongoDB: trainBookingDB"))
  .catch((err) => console.error("❌ MongoDB connection error:", err));

// ================= Schemas & Models =================

// User Schema
const userSchema = new mongoose.Schema({
  name: String,
  email: String,
  password: String, // hashed password
});
const User = mongoose.model("User", userSchema);

// Train Schema
const trainSchema = new mongoose.Schema({
  trainNumber: String,
  trainName: String,
  source: String,
  destination: String,
  departureTime: String,
  arrivalTime: String,
  price: Number,
  availableSeats: Number,
});
const Train = mongoose.model("Train", trainSchema);

// Booking Schema
const bookingSchema = new mongoose.Schema({
  passengerName: String,
  email: String,
  phone: String,
  dob: String,
  bookingDate: String,
  classType: String,
  trainName: String,
  trainNumber: String,
  source: String,
  destination: String,
  departureTime: String,
  arrivalTime: String,
  price: Number,
});
const Booking = mongoose.model("Booking", bookingSchema);

// ================= API Routes =================

// User Signup
app.post("/users/signup", async (req, res) => {
  const { name, email, password } = req.body;

  try {
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: "Email already exists" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const newUser = new User({ name, email, password: hashedPassword });
    await newUser.save();

    res.status(201).json({ message: "Signup successful" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

// User Login
app.post("/users/login", async (req, res) => {
  const { email, password } = req.body;

  try {
    const user = await User.findOne({ email });
    if (!user) return res.status(400).json({ message: "User not found" });

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(400).json({ message: "Invalid password" });

    res.json({ message: "Login successful", user });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

// Add Train (Admin)
app.post("/trains", async (req, res) => {
  try {
    const train = new Train(req.body);
    await train.save();
    res.status(201).json(train);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// Search Trains (Case-insensitive + Trimmed)
app.get("/trains/search", async (req, res) => {
  try {
    let { source, destination } = req.query;
    if (!source || !destination) {
      return res.status(400).json({ message: "Please provide source and destination" });
    }
    source = source.trim();
    destination = destination.trim();

    const trains = await Train.find({
      source: { $regex: `^${source}$`, $options: "i" },
      destination: { $regex: `^${destination}$`, $options: "i" }
    });

    if (trains.length === 0) {
      return res.status(404).json({ message: "No trains found for this route" });
    }

    res.json(trains);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Create Booking
app.post("/bookings", async (req, res) => {
  try {
    const booking = new Booking(req.body);
    await booking.save();
    res.status(201).json(booking);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// Get All Bookings
app.get("/trains/all", async (req, res) => {
  try {
    const trains = await Train.find();
    console.log("Fetched trains:", trains);
    res.json(trains);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});
// Update train
app.put("/trains/:id", async (req, res) => {
  try {
    const updated = await Train.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(updated);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Get all trains
app.get("/trains", async (req, res) => {
  try {
    const trains = await Train.find();
    console.log("Fetched trains:", trains); // ✅ log here
    res.json(trains);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
});


// Delete a train
app.delete("/trains/:id", async (req, res) => {
  try {
    await Train.findByIdAndDelete(req.params.id);
    res.json({ message: "Train deleted" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});
app.get("/bookings", async (req, res) => {
  try {
    const bookings = await Booking.find();
    res.json(bookings);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ================= Start Server =================
const PORT = 5000;
app.listen(PORT, () => console.log(`🚀 Server running on http://localhost:${PORT}`));
