const express = require("express");
const fs = require("fs");
const path = require("path");
const { Transaction } = require("../models/wallet");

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

// Simulated price provider (fake exchange)
function getPrice(symbol) {
  // very simple deterministic fake price for demonstration
  const base = { BTC: 30000, ETH: 2000, LTC: 100, USD: 1 };
  return base[symbol] || 1;
}

// Buy coin using USD balance in wallet
router.post("/buy", (req, res) => {
  const { walletId, symbol, usdAmount } = req.body;
  if (!walletId || !symbol || typeof usdAmount !== "number")
    return res
      .status(400)
      .json({ error: "walletId, symbol and numeric usdAmount required" });
  const data = loadData();
  const w = data.wallets.find((x) => x.id === walletId);
  if (!w) return res.status(404).json({ error: "wallet not found" });
  const price = getPrice(symbol);
  const qty = usdAmount / price;
  if ((w.balances["USD"] || 0) < usdAmount)
    return res.status(400).json({ error: "insufficient USD balance" });
  w.balances["USD"] = (w.balances["USD"] || 0) - usdAmount;
  w.balances[symbol] = (w.balances[symbol] || 0) + qty;
  const txBuy = new Transaction(
    "buy",
    symbol,
    qty,
    `bought for USD ${usdAmount} @ ${price}`,
  );
  w.transactions.push(txBuy);
  saveData(data);
  res.json({ wallet: w, price, qty });
});

// Sell coin to receive USD
router.post("/sell", (req, res) => {
  const { walletId, symbol, qty } = req.body;
  if (!walletId || !symbol || typeof qty !== "number")
    return res
      .status(400)
      .json({ error: "walletId, symbol and numeric qty required" });
  const data = loadData();
  const w = data.wallets.find((x) => x.id === walletId);
  if (!w) return res.status(404).json({ error: "wallet not found" });
  if ((w.balances[symbol] || 0) < qty)
    return res.status(400).json({ error: "insufficient coin balance" });
  const price = getPrice(symbol);
  const usdReceive = qty * price;
  w.balances[symbol] = (w.balances[symbol] || 0) - qty;
  w.balances["USD"] = (w.balances["USD"] || 0) + usdReceive;
  const txSell = new Transaction(
    "sell",
    symbol,
    -qty,
    `sold for USD ${usdReceive} @ ${price}`,
  );
  w.transactions.push(txSell);
  saveData(data);
  res.json({ wallet: w, price, usdReceive });
});

module.exports = router;
