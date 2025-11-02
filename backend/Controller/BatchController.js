const express = require("express");
const Batch = require("../Model/BatchModel");

const router = express.Router();

/**
 * @route POST /batches/
 * @desc Create a new batch
 */
router.post("/", async (req, res) => {
  try {
    const { batchName, startDate, endDate } = req.body;

    // Validate required fields
    if (!batchName || !startDate || !endDate) {
      return res.status(400).json({ message: "All fields (batchName, startDate, endDate) are required." });
    }

    // Check if batch already exists
    const existingBatch = await Batch.findOne({ batchName });
    if (existingBatch) {
      return res.status(400).json({ message: "Batch already exists with this name." });
    }

    // Create new batch
    const newBatch = await Batch.create({
      batchName,
      startDate,
      endDate,
    });

    res.status(201).json({ 
      message: "Batch created successfully",
      batch: newBatch 
    });
  } catch (error) {
    console.error("Batch Creation Error:", error);
    res.status(500).json({ message: "Error creating batch", error: error.message });
  }
});

/**
 * @route GET /batches/
 * @desc Get all batches
 */
router.get("/", async (req, res) => {
  try {
    const batches = await Batch.find();
    
    res.json({
      count: batches.length,
      batches
    });
  } catch (error) {
    res.status(500).json({ message: "Error fetching batches", error: error.message });
  }
});

/**
 * @route GET /batches/:id
 * @desc Get a batch by ID
 */
router.get("/:id", async (req, res) => {
  try {
    const batch = await Batch.findById(req.params.id);
    if (!batch) {
      return res.status(404).json({ message: "Batch not found" });
    }
    res.json(batch);
  } catch (error) {
    res.status(500).json({ message: "Error fetching batch", error });
  }
});

/**
 * @route PUT /batches/:id
 * @desc Update a batch
 */
router.put("/:id", async (req, res) => {
  try {
    const { batchName, startDate, endDate } = req.body;

    // Find and update batch
    const updatedBatch = await Batch.findByIdAndUpdate(
      req.params.id,
      { batchName, startDate, endDate },
      { new: true }
    );

    if (!updatedBatch) {
      return res.status(404).json({ message: "Batch not found" });
    }

    res.json(updatedBatch);
  } catch (error) {
    res.status(500).json({ message: "Error updating batch", error });
  }
});

/**
 * @route DELETE /batches/:id
 * @desc Delete a batch
 */
router.delete("/:id", async (req, res) => {
  try {
    const deletedBatch = await Batch.findByIdAndDelete(req.params.id);
    if (!deletedBatch) {
      return res.status(404).json({ message: "Batch not found" });
    }
    res.json({ message: "Batch deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: "Error deleting batch", error });
  }
});

module.exports = router;