require("dotenv").config();
const express = require("express");

const app = express();
app.use(express.json());

// -------- HEALTH API --------
app.get("/health", (req, res) => {
  res.status(200).json({
    is_success: true,
    official_email: process.env.OFFICIAL_EMAIL
  });
});

// -------- BFHL API --------
app.post("/bfhl", (req, res) => {
  res.status(200).json({
    is_success: true,
    official_email: process.env.OFFICIAL_EMAIL,
    data: "POST API working"
  });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log("Server running on port", PORT);
});
