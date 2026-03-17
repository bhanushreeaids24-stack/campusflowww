const express = require("express");
const router = express.Router();
const Event = require("../models/Event");

// Create event
router.post("/add", async (req, res) => {
  const event = new Event(req.body);
  await event.save();
  res.json(event);
});

// Get all events
router.get("/", async (req, res) => {
  const events = await Event.find();
  res.json(events);
});

module.exports = router;