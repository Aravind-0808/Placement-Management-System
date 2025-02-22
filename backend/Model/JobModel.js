const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String, required: true},
  eligibility: { type: String, required: true},
  location: { type: String, required: true},
  type: { type: String, required: true},
});

module.exports = mongoose.model("Jobdetails", userSchema);