const express = require("express");
const Event = require("../Model/ApplicationModel");

const router = express.Router();

// ➤ CREATE Event (POST)
router.post("/", async (req, res) => {
  try {
    const { jobid, name, email, number, resume, status } = req.body;

    // Check if all fields are provided
    if (!jobid || !name || !email || !number || !resume || !status) {
      return res.status(400).json({ error: "All fields are required" });
    }

    // Check if jobid already exists
    const existingEvent = await Event.findOne({ jobid });
    if (existingEvent) {
      return res.status(409).json({ error: "Job ID already exists" }); // 409 Conflict
    }

    // Create and save the new event
    const newEvent = new Event({ jobid, name, email, number, resume, status });
    await newEvent.save();

    res.status(201).json(newEvent);
  } catch (error) {
    console.error("Error creating event:", error.message);
    res
      .status(500)
      .json({ error: "Internal Server Error", details: error.message });
  }
});

// ➤ UPDATE Event (PUT)
router.put("/:id", async (req, res) => {
  try {
    const { jobid, name, email, number, resume, status } = req.body;
    if (!jobid || !name || !email || !number || !resume || !status) {
      return res.status(400).json({ error: "All fields are required" });
    }

    const updatedEvent = await Event.findByIdAndUpdate(
      req.params.id,
      { jobid, name, email, number, resume, status },
      { new: true }
    );

    if (!updatedEvent)
      return res.status(404).json({ error: "Event not found" });

    res.json(updatedEvent);
  } catch (error) {
    res.status(500).json({ error: "Error updating event" });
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

router.get("/:jobid", async (req, res) => {
  try {
    const { jobid } = req.params;

    // Find event by jobid (as a string, not _id)
    const event = await Event.findOne({ jobid });

    if (!event) {
      return res.status(404).json({ error: "Event not found" });
    }

    res.json(event);
  } catch (error) {
    console.error(jobid);
    res
      .status(500)
      .json({ error: "Internal Server Error", details: error.message });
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
