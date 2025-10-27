const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const bodyParser = require("body-parser");

const app = express();
app.use(cors());
app.use(bodyParser.json());

// MongoDB Connection
mongoose.connect("mongodb://127.0.0.1:27017/bloodbank", {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => console.log("✅ MongoDB Connected"))
.catch(err => console.log("❌ MongoDB Error:", err));

// Donor Schema
const donorSchema = new mongoose.Schema({
  name: String,
  bloodGroup: String,
  city: String
});
const Donor = mongoose.model("Donor", donorSchema);

// Blood Request Schema
const requestSchema = new mongoose.Schema({
  patientName: String,
  bloodGroup: String,
  hospital: String
});
const Request = mongoose.model("Request", requestSchema);

// ROUTES

// ✅ Add Donor
app.post("/api/donors", async (req, res) => {
  try {
    const donor = new Donor(req.body);
    await donor.save();
    res.json({ message: "Donor added successfully", donor });
  } catch (error) {
    res.status(500).json({ error: "Error adding donor" });
  }
});

// ✅ Get Donors
app.get("/api/donors", async (req, res) => {
  const donors = await Donor.find();
  res.json(donors);
});

// ✅ Add Request
app.post("/api/requests", async (req, res) => {
  try {
    const request = new Request(req.body);
    await request.save();
    res.json({ message: "Request submitted", request });
  } catch (error) {
    res.status(500).json({ error: "Error submitting request" });
  }
});

// ✅ Get Requests
app.get("/api/requests", async (req, res) => {
  const requests = await Request.find();
  res.json(requests);
});

// Start Server
const PORT = 5000;
app.listen(PORT, () => console.log(`🚀 Server running on http://localhost:${PORT}`));
