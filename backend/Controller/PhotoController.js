const express = require("express");
const multer = require("multer");
const Event = require("../Model/PhotoModel");

const router = express.Router();
const upload = multer({ storage: multer.memoryStorage() }); // Store file in memory

// ➤ CREATE Event (POST)
router.post("/", upload.single("image"), async (req, res) => {
  try {
    const { heading, description} = req.body;
    const image = req.file ? req.file.buffer.toString("base64") : null;

    if (!heading || !description || !image)
      return res.status(400).json({ error: "All fields required" });

    const newEvent = await Event.create({ heading, description, image });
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
router.put("/:id", upload.single("image"), async (req, res) => {
  try {
    const { heading, description } = req.body;
    let updatedData = { heading, description};

    if (req.file) updatedData.image = req.file.buffer.toString("base64");

    const updatedEvent = await Event.findByIdAndUpdate(
      req.params.id,
      updatedData,
      { new: true }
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
