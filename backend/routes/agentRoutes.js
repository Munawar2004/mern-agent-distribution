const express = require("express");
const router = express.Router();
const auth = require("../middleware/authMiddleware");
const { createAgent, getAgents,getAgentData } = require("../controllers/agentController");


router.get("/:agentId/data", auth, getAgentData);

router.post("/create", auth, createAgent);
router.get("/", auth, getAgents);

module.exports = router;
