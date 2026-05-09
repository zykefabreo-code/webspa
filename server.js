const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());


   //MONGODB CONNECT
   
mongoose.connect("mongodb://127.0.0.1:27017/spaDB")
  .then(() => console.log("✅ Connected to MongoDB"))
  .catch(err => console.log("Mongo Error:", err));

   //VALIDATION FUNCTION

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

   //USER SCHEMA
   
const UserSchema = new mongoose.Schema({
  email: String,
  password: String,
  role: { type: String, default: "user" }
});

const User = mongoose.model("User", UserSchema);

   //BOOKING SCHEMA

const BookingSchema = new mongoose.Schema({
  email: String,
  massage: String,
  time: String,
  date: String,
  therapist: String,
  createdAt: { type: Date, default: Date.now }
});

const Booking = mongoose.model("Booking", BookingSchema);

   //REGISTER

app.post("/register", async (req, res) => {
  try {
    let { email, password } = req.body;

    email = email?.trim();
    password = password?.trim();

    console.log("REGISTER:", email);

    if (!email || !password) {
      return res.status(400).json({ message: "Missing fields" });
    }

    if (!isValidEmail(email)) {
      return res.status(400).json({ message: "Invalid email format" });
    }

    if (password.length < 6) {
      return res.status(400).json({ message: "Password must be at least 6 characters" });
    }

    const existingUser = await User.findOne({ email });

    if (existingUser) {
      return res.status(400).json({ message: "User already exists" });
    }

    const newUser = new User({ email, password });
    await newUser.save();

    console.log("User saved:", email);

    res.json({ message: "Registered Successfully" });

  } catch (err) {
    console.log("REGISTER ERROR:", err);
    res.status(500).json({ message: "Register error" });
  }
});

   //LOGIN


app.post("/login", async (req, res) => {
  try {
    let { email, password } = req.body;

    email = email?.trim();
    password = password?.trim();

    console.log("LOGIN:", email);

    if (!email || !password) {
      return res.status(400).json({ message: "Missing fields" });
    }

    if (!isValidEmail(email)) {
      return res.status(400).json({ message: "Invalid email format" });
    }

    const user = await User.findOne({ email });

    if (!user) {
      return res.status(401).json({ message: "User not found" });
    }

    if (user.password !== password) {
      return res.status(401).json({ message: "Wrong password" });
    }

    res.json({
      email: user.email,
      role: user.role
    });

  } catch (err) {
    console.log("LOGIN ERROR:", err);
    res.status(500).json({ message: "Login error" });
  }
});

   //BOOKING
app.post("/book", async (req, res) => {
  try {
    let { email, massage, time, date, therapist } = req.body;

    email = email?.trim();
    massage = massage?.trim();
    time = time?.trim();
    date = date?.trim();
    therapist = therapist?.trim();

    console.log("BOOKING REQUEST:", req.body);

    if (!email || !massage || !time || !date || !therapist) {
      return res.status(400).json({ message: "Missing fields" });
    }

    if (!isValidEmail(email)) {
      return res.status(400).json({ message: "Invalid email format" });
    }

    // prevent duplicate booking
    const existing = await Booking.findOne({ email, date, time });

    if (existing) {
      return res.status(400).json({ message: "Already booked this slot" });
    }

    const newBooking = new Booking({
      email,
      massage,
      time,
      date,
      therapist
    });

    await newBooking.save();

    console.log("BOOKING SAVED:", newBooking);

    res.json({ message: "Booking successful ✔" });

  } catch (err) {
    console.log("BOOKING ERROR:", err);
    res.status(500).json({ message: "Booking error" });
  }
});

   //START SERVER
    
app.listen(3000, () => {
  console.log("🚀 Server running on http://localhost:3000");
});