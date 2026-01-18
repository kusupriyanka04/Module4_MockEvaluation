import express from "express";
import { readDB } from "../file.js";

const router = express.Router();

// ALL ORDERS
router.get("/allorders", (req, res) => {
  const db = readDB();
  const orders = [];
  //db.orders.forEach((o) => orders.push(o));

  res.json({ count: db.orders.length, data: db.orders });
});

// CANCELLED ORDERS
router.get("/cancelled-orders", (req, res) => {
  const db = readDB();
  const cancelled = db.orders.filter((o) => o.status === "cancelled");
  res.json({ count: cancelled.length, data: cancelled });
});

// SHIPPED ORDERS
router.get("/shipped", (req, res) => {
  const db = readDB();
  const shipped = db.orders.filter((o) => o.status === "shipped");
  res.json({ count: shipped.length, data: shipped });
});

// TOTAL REVENUE PER PRODUCT
router.get("/total-revenue/:productId", (req, res) => {
  const db = readDB();
  const productId = Number(req.params.productId);

  const product = db.products.find((p) => p.id === productId);
  if (!product) return res.status(404).json({ message: "Product not found" });

  const revenue = db.orders
    .filter((o) => o.productId === productId && o.status !== "cancelled")
    .reduce((sum, o) => sum + o.quantity * product.price, 0);

  res.json({ productId, totalRevenue: revenue });
});

// OVERALL REVENUE
router.get("/alltotalrevenue", (req, res) => {
  const db = readDB();
  const revenue = db.orders
    .filter((o) => o.status !== "cancelled")
    .reduce((sum, o) => {
      const product = db.products.find((p) => p.id === o.productId);
      return sum + o.quantity * product.price;
    }, 0);

  res.json({ totalRevenue: revenue });
});

export default router;
