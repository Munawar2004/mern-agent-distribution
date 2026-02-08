const mongoose = require("mongoose");

const agentSchema = new mongoose.Schema({
  name: String,
  email: {
    type: String,
    unique: true
  },
  mobile: String,
  match: /^\+\d{1,4}\s?\d{6,14}$/,
  example: "+91 9876543210",
  password: String
});

module.exports = mongoose.model("Agent", agentSchema);
