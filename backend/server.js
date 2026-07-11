const express = require("express");
const cors = require("cors");
require("dotenv").config();


const uploadRoute = require("./routes/upload");

const app = express();

app.use(cors());
app.use(express.json());

// Test Route
app.get("/", (req, res) => {
  res.json({
    message: "GrowEasy AI CSV Importer Backend is Running 🚀",
  });
});

// Upload Route
app.use("/upload", uploadRoute);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});