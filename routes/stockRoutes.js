import express from "express";
import pool from "../config/db.js";
import { getRandomPrice } from "../services/priceService.js";

const router = express.Router();

// POST /reward
router.post("/reward", async (req, res) => {
  try {
    const { userId, stockSymbol, quantity, timestamp } = req.body;

    if (!userId || !stockSymbol || !quantity) {
      return res.status(400).json({ message: "Missing required fields" });
    }

    const [result] = await pool.query(
      "INSERT INTO rewards (user_id, stock_symbol, quantity, reward_time) VALUES (?, ?, ?, ?)",
      [userId, stockSymbol, quantity, timestamp || new Date()]
    );

    res.json({ message: "Reward recorded", rewardId: result.insertId });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
});

// GET /today-stocks/:userId
router.get("/today-stocks/:userId", async (req, res) => {
  try {
    const { userId } = req.params;
    const [rows] = await pool.query(
      "SELECT * FROM rewards WHERE user_id = ? AND DATE(reward_time) = CURDATE()",
      [userId]
    );
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: "Server error" });
  }
});

// GET /historical-inr/:userId
router.get("/historical-inr/:userId", async (req, res) => {
  try {
    const { userId } = req.params;
    const [rows] = await pool.query(
      `SELECT DATE(reward_time) as day, stock_symbol, SUM(quantity) as total_quantity
       FROM rewards 
       WHERE user_id = ? AND DATE(reward_time) < CURDATE()
       GROUP BY day, stock_symbol`,
      [userId]
    );

    const history = rows.map(r => ({
      day: r.day,
      stock: r.stock_symbol,
      quantity: r.total_quantity,
      inrValue: r.total_quantity * getRandomPrice(r.stock_symbol),
    }));

    res.json(history);
  } catch (err) {
    res.status(500).json({ error: "Server error" });
  }
});

// GET /stats/:userId
router.get("/stats/:userId", async (req, res) => {
  try {
    const { userId } = req.params;

    const [today] = await pool.query(
      `SELECT stock_symbol, SUM(quantity) as total_quantity 
       FROM rewards WHERE user_id = ? AND DATE(reward_time) = CURDATE()
       GROUP BY stock_symbol`,
      [userId]
    );

    const [portfolio] = await pool.query(
      `SELECT stock_symbol, SUM(quantity) as total_quantity 
       FROM rewards WHERE user_id = ?
       GROUP BY stock_symbol`,
      [userId]
    );

    const portfolioValue = portfolio.reduce(
      (acc, p) => acc + p.total_quantity * getRandomPrice(p.stock_symbol),
      0
    );

    res.json({ today, portfolioValue });
  } catch (err) {
    res.status(500).json({ error: "Server error" });
  }
});

// GET /portfolio/:userId
router.get("/portfolio/:userId", async (req, res) => {
  try {
    const { userId } = req.params;
    const [rows] = await pool.query(
      `SELECT stock_symbol, SUM(quantity) as total_quantity 
       FROM rewards WHERE user_id = ?
       GROUP BY stock_symbol`,
      [userId]
    );

    const portfolio = rows.map(r => ({
      stock: r.stock_symbol,
      quantity: r.total_quantity,
      inrValue: r.total_quantity * getRandomPrice(r.stock_symbol),
    }));

    res.json(portfolio);
  } catch (err) {
    res.status(500).json({ error: "Server error" });
  }
});

export default router;
