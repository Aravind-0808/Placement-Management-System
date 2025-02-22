const mongoose = require("mongoose");

const eventSchema = new mongoose.Schema(
  {
    jobid: { type: String, required: true },
    name: { type: String, required: true },
    email: { type: String, required: true },
    number: { type: String, required: true },
    resume: { type: String, required: true },
    status: { type: String, required: true },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Appliaction", eventSchema);
