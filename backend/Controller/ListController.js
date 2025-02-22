const express = require("express");
const Event = require("../Model/ListModel");

const router = express.Router();

// ➤ CREATE Event (POST)
router.post("/", async (req, res) => {
  try {
    const { name, department, company, package } = req.body;
    if (!name || !department || !company || !package ) {
      return res
        .status(400)
        .json({ error: "All are required" });
    }

    const newEvent = new Event({ name, department, company, package });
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
    const { name, department, company, package } = req.body;

    const updatedEvent = await Event.findByIdAndUpdate(
      req.params.id,
      {  name, department, company, package },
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
