const express = require("express");
const router = express.Router();

const auth = require("../middleware/authMiddleware");
const upload = require("../middleware/uploadMiddleware");
const { uploadAndDistribute } = require("../controllers/uploadController");

router.post(
  "/",
  auth,
  upload.single("file"),
  uploadAndDistribute
);

module.exports = router;
