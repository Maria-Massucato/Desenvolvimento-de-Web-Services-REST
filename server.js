const express = require("express");
const cors = require("cors");
const path = require("path");

const walletsRouter = require("./routes/wallets");
const exchangeRouter = require("./routes/exchange");

const app = express();
app.use(cors());
app.use(express.json());

// API routes
app.use("/api/wallets", walletsRouter);
app.use("/api/exchange", exchangeRouter);

// Serve frontend
app.use(express.static(path.join(__dirname, "public")));

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
