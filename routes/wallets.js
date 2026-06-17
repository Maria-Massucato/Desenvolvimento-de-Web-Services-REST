const express = require("express");
const fs = require("fs");
const path = require("path");
const { Wallet, Transaction } = require("../models/wallet");

const router = express.Router();
const STORAGE = path.join(__dirname, "..", "data", "storage.json");

function loadData() {
  try {
    const raw = fs.readFileSync(STORAGE, "utf8");
    return JSON.parse(raw);
  } catch (e) {
    return { wallets: [] };
  }
}

function saveData(data) {
  fs.writeFileSync(STORAGE, JSON.stringify(data, null, 2), "utf8");
}

// List wallets
router.get("/", (req, res) => {
  const data = loadData();
  res.json(data.wallets);
});

// Create wallet
router.post("/", (req, res) => {
  const { name } = req.body;
  if (!name) return res.status(400).json({ error: "name required" });
  const data = loadData();
  const w = new Wallet(name);
  // initialize with USD 0 by default
  w.balances["USD"] = 0;
  data.wallets.push(w);
  saveData(data);
  res.status(201).json(w);
});

// Get wallet by id
router.get("/:id", (req, res) => {
  const data = loadData();
  const w = data.wallets.find((x) => x.id === req.params.id);
  if (!w) return res.status(404).json({ error: "wallet not found" });
  res.json(w);
});

// Delete wallet
router.delete("/:id", (req, res) => {
  const data = loadData();
  const idx = data.wallets.findIndex((x) => x.id === req.params.id);
  if (idx === -1) return res.status(404).json({ error: "wallet not found" });
  data.wallets.splice(idx, 1);
  saveData(data);
  res.json({ ok: true });
});

// Add coins to wallet (deposit)
router.post("/:id/coins", (req, res) => {
  const { symbol, amount, description } = req.body;
  if (!symbol || typeof amount !== "number")
    return res
      .status(400)
      .json({ error: "symbol and numeric amount required" });
  const data = loadData();
  const w = data.wallets.find((x) => x.id === req.params.id);
  if (!w) return res.status(404).json({ error: "wallet not found" });
  w.balances[symbol] = (w.balances[symbol] || 0) + amount;
  const tx = new Transaction("add", symbol, amount, description || "deposit");
  w.transactions.push(tx);
  saveData(data);
  res.json(w);
});

// Remove coins from wallet (withdraw)
router.post("/:id/coins/remove", (req, res) => {
  const { symbol, amount, description } = req.body;
  if (!symbol || typeof amount !== "number")
    return res
      .status(400)
      .json({ error: "symbol and numeric amount required" });
  const data = loadData();
  const w = data.wallets.find((x) => x.id === req.params.id);
  if (!w) return res.status(404).json({ error: "wallet not found" });
  const current = w.balances[symbol] || 0;
  if (current < amount)
    return res.status(400).json({ error: "insufficient balance" });
  w.balances[symbol] = current - amount;
  const tx = new Transaction(
    "remove",
    symbol,
    -amount,
    description || "withdraw",
  );
  w.transactions.push(tx);
  saveData(data);
  res.json(w);
});

// Transfer between wallets
router.post("/transfer", (req, res) => {
  const { fromId, toId, symbol, amount, description } = req.body;
  if (!fromId || !toId || !symbol || typeof amount !== "number")
    return res
      .status(400)
      .json({ error: "fromId, toId, symbol and numeric amount required" });
  const data = loadData();
  const from = data.wallets.find((x) => x.id === fromId);
  const to = data.wallets.find((x) => x.id === toId);
  if (!from || !to) return res.status(404).json({ error: "wallet not found" });
  if ((from.balances[symbol] || 0) < amount)
    return res.status(400).json({ error: "insufficient balance" });
  from.balances[symbol] = (from.balances[symbol] || 0) - amount;
  to.balances[symbol] = (to.balances[symbol] || 0) + amount;
  const txOut = new Transaction(
    "transfer-out",
    symbol,
    -amount,
    description || `to ${toId}`,
  );
  const txIn = new Transaction(
    "transfer-in",
    symbol,
    amount,
    description || `from ${fromId}`,
  );
  from.transactions.push(txOut);
  to.transactions.push(txIn);
  saveData(data);
  res.json({ from, to });
});

// Get transactions for wallet
router.get("/:id/transactions", (req, res) => {
  const data = loadData();
  const w = data.wallets.find((x) => x.id === req.params.id);
  if (!w) return res.status(404).json({ error: "wallet not found" });
  res.json(w.transactions || []);
});

module.exports = router;
