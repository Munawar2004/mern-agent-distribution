const Agent = require("../models/Agents");
const bcrypt = require("bcryptjs");

const AssignedList = require("../models/AssignedList");

exports.getAgentData = async (req, res) => {
  const { agentId } = req.params;

  const data = await AssignedList.find({ agentId });

  res.json(data);
};


exports.createAgent = async (req, res) => {
  try {
    const agentCount = await Agent.countDocuments();

    if (agentCount >= 5) {
      return res.status(400).json({
        message: "Maximum of 5 agents allowed"
      });
    }

    const { name, email, mobile, password } = req.body;

    const existing = await Agent.findOne({ email });
    if (existing) {
      return res.status(400).json({ message: "Agent already exists" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const agent = new Agent({
      name,
      email,
      mobile,
      password: hashedPassword
    });

    await agent.save();
    res.json({ message: "Agent created successfully" });

  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
};


exports.getAgents = async (req, res) => {
  const agents = await Agent.find();
  res.json(agents);
};
