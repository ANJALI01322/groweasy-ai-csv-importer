const fs = require("fs");
const express = require("express");
const multer = require("multer");
const path = require("path");

const { parseCSV } = require("../utils/csvParser");
const { extractCRMData } = require("../services/gemini");

const router = express.Router();

const uploadDir = path.join(__dirname, "../uploads");

if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, { recursive: true });
}

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
  cb(null, uploadDir);
},
  filename: function (req, file, cb) {
    cb(null, Date.now() + path.extname(file.originalname));
  },
});

const upload = multer({ storage });

router.post("/", upload.single("file"), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: "CSV file is required",
      });
    }

    const records = await parseCSV(req.file.path);

    const aiResponse = await extractCRMData(records);

    let parsedRecords;

    try {
      // Gemini sometimes returns ```json ... ```
      const cleaned = aiResponse
        .replace(/```json/g, "")
        .replace(/```/g, "")
        .trim();

      parsedRecords = JSON.parse(cleaned);
    } catch {
      return res.status(500).json({
        success: false,
        message: "AI returned invalid JSON",
        aiResponse,
      });
    }

    res.json({
      success: true,
      totalImported: parsedRecords.length,
      totalSkipped: records.length - parsedRecords.length,
      records: parsedRecords,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
});

module.exports = router;