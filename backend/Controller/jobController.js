const express = require("express");
const Event = require("../Model/JobModel");

const router = express.Router();

// ➤ CREATE Event (POST)
router.post("/", async (req, res) => {
  try {
    const { title, description, eligibility, location, type } = req.body;
    if (!title || !description || !eligibility || !location || !type) {
      return res
        .status(400)
        .json({ error: "All are required" });
    }

    const newEvent = new Event({ title, description, eligibility, location, type });
    await newEvent.save();

    res.status(201).json(newEvent);
  } catch (error) {
    res.status(500).json({ error: "Error creating event" });
  }
});

// ➤ GET All Events (GET)
router.get("/", async (req, res) => {
  try {
    const events = await Event.find().sort({ createdAt: -1 });
    res.json(events);
  } catch (error) {
    res.status(500).json({ error: "Error fetching events" });
  }
});

// ➤ GET Single Event by ID (GET)
router.get("/:id", async (req, res) => {
  try {
    const event = await Event.findById(req.params.id);
    if (!event) return res.status(404).json({ error: "Event not found" });
    res.json(event);
  } catch (error) {
    res.status(500).json({ error: "Error fetching event" });
  }
});



// ➤ UPDATE Event (PUT)
router.put("/:id", async (req, res) => {
  try {
    const { title, description, eligibility, location, type } = req.body;

    const updatedEvent = await Event.findByIdAndUpdate(
      req.params.id,
      {title, description, eligibility, location, type },
      { new: true, runValidators: true }
    );

    if (!updatedEvent)
      return res.status(404).json({ error: "Event not found" });

    res.json(updatedEvent);
  } catch (error) {
    res.status(500).json({ error: "Error updating event" });
  }
});

// ➤ DELETE Event (DELETE)
router.delete("/:id", async (req, res) => {
  try {
    const deletedEvent = await Event.findByIdAndDelete(req.params.id);
    if (!deletedEvent)
      return res.status(404).json({ error: "Event not found" });

    res.json({ message: "Event deleted successfully" });
  } catch (error) {
    res.status(500).json({ error: "Error deleting event" });
  }
});

module.exports = router;
