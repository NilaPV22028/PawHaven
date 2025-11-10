// server/routes/contact.js
import express from "express";
import Contact from "../models/contact.js";
console.log("📨 Contact route loaded successfully");

const router = express.Router();

// POST route for contact form
router.post("/", async (req, res) => {
  try {
    const { name, email, message } = req.body;

    // Save to MongoDB
    const newContact = new Contact({ name, email, message });
    await newContact.save();

    res.status(201).json({ message: "🐾 Message saved successfully!" });
  } catch (error) {
    res.status(500).json({ error: "Server error, please try again!" });
  }
});

export default router;
