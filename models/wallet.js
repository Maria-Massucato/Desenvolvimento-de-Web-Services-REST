const fs = require("fs");
const path = require("path");

// Simple Wallet and Transaction classes for modeling
class Transaction {
  constructor(type, symbol, amount, description = "") {
    this.id = Transaction._id();
    this.type = type; // 'add', 'remove', 'transfer-in', 'transfer-out', 'buy', 'sell'
    this.symbol = symbol;
    this.amount = amount; // positive numbers
    this.description = description;
    this.date = new Date().toISOString();
  }

  static _id() {
    return `${Date.now()}-${Math.floor(Math.random() * 10000)}`;
  }
}

class Wallet {
  constructor(name) {
    this.id = Wallet._id();
    this.name = name;
    this.balances = {}; // { 'BTC': 0.5, 'USD': 1000 }
    this.transactions = [];
    this.createdAt = new Date().toISOString();
  }

  static _id() {
    return `${Date.now()}-${Math.floor(Math.random() * 10000)}`;
  }

  // Compute total balance for a given symbol (or 0)
  getBalance(symbol) {
    return this.balances[symbol] || 0;
  }

  addBalance(symbol, amount) {
    this.balances[symbol] = (this.balances[symbol] || 0) + amount;
  }

  addTransaction(tx) {
    this.transactions.push(tx);
  }
}

module.exports = { Wallet, Transaction };
