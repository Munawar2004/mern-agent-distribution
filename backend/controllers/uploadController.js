const fs = require("fs");
const csv = require("csv-parser");
const xlsx = require("xlsx");

const Agent = require("../models/Agents");
const AssignedList = require("../models/AssignedList");

/**
 * Upload file, validate, distribute & save
 */
exports.uploadAndDistribute = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: "No file uploaded" });
    }

    const agents = await Agent.find();
    if (agents.length !== 5) {
      return res.status(400).json({
        message: "Exactly 5 agents must exist before upload"
      });
    }

    let records = [];

    // ---------- CSV ----------
    if (req.file.mimetype === "text/csv") {
      fs.createReadStream(req.file.path)
        .pipe(csv())
        .on("data", row => records.push(row))
        .on("end", async () => {
          const result = await processDistribution(records, agents);

          if (!result.success) {
            return res.status(400).json({ message: "Invalid file format" });
          }

          return res.json({
            message: "CSV uploaded & distributed successfully"
          });
        })
        .on("error", () => {
          return res.status(400).json({ message: "Invalid file format" });
        });

      return;
    }

    // ---------- EXCEL ----------
    const workbook = xlsx.readFile(req.file.path);
    const sheetName = workbook.SheetNames[0];
    records = xlsx.utils.sheet_to_json(workbook.Sheets[sheetName]);

    const result = await processDistribution(records, agents);

    if (!result.success) {
      return res.status(400).json({ message: "Invalid file format" });
    }

    return res.json({ message: "File uploaded & distributed successfully" });

  } catch (err) {
    console.error("UPLOAD ERROR:", err);
    return res.status(500).json({ message: "Server error" });
  }
};


/**
 * Validate & distribute records
 */
const processDistribution = async (records, agents) => {

  if (!records || records.length === 0) {
    return { success: false, message: "Invalid file format" };
  }

  // Remove empty rows
  const validRows = records.filter(
    item => item.FirstName || item.Phone || item.Notes
  );

  if (validRows.length === 0) {
    return { success: false, message: "Invalid file format" };
  }

  // Normalize & validate
  const cleanedRecords = [];

  for (const item of validRows) {
    const firstName = item.FirstName?.toString().trim();
    const phone = item.Phone?.toString().trim();
    const notes = item.Notes?.toString().trim();

    if (!firstName || !phone || !notes) {
      return { success: false, message: "Invalid file format" };
    }

    cleanedRecords.push({
      firstName,
      phone,
      notes
    });
  }

  if (cleanedRecords.length === 0) {
    return { success: false, message: "Invalid file format" };
  }

  // Clear old assignments
  await AssignedList.deleteMany({});

  // Distribute equally
  for (let i = 0; i < cleanedRecords.length; i++) {
    const agentIndex = i % agents.length;

    await AssignedList.create({
      agentId: agents[agentIndex]._id,
      ...cleanedRecords[i]
    });
  }

  return { success: true };
};


