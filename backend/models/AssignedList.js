const mongoose = require("mongoose");

const assignedListSchema = new mongoose.Schema({
  agentId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Agent"
  },
  firstName: String,
  phone: String,
  notes: String,
  uploadedAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model("AssignedList", assignedListSchema);
