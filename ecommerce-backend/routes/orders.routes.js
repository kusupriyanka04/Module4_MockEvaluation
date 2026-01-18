import express from "express";
import { readDB, writeDB } from "../file.js";

const router = express.Router();

// CREATE ORDER
router.post("/", (req, res) => {
  const { productId, quantity } = req.body;
  const db = readDB();

  const product = db.products.find((p) => p.id === productId);
  if (!product) return res.status(404).json({ message: "Product not found" });

  if (product.stock === 0) return res.status(400).json({ message: "Stock empty" });
  if (quantity > product.stock)
    return res.status(400).json({ message: "Insufficient stock" });

  product.stock -= quantity;
  const totalAmount = product.price * quantity;

  const newOrder = {
    id: Date.now(),
    productId,
    quantity,
    totalAmount,
    status: "placed",
    createdAt: new Date().toISOString().split("T")[0]
  };

  db.orders.push(newOrder);
  writeDB(db);

  res.status(201).json({
    success: true,
    message: "Order placed successfully",
    data: newOrder
  });
});

// GET ALL ORDERS
router.get("/", (req, res) => {
  const db = readDB();
  res.json({ success: true, data: db.orders });
});

// CANCEL ORDER
router.delete("/:orderId", (req, res) => {
  const orderId = Number(req.params.orderId);
  const db = readDB();
  const order = db.orders.find((o) => o.id === orderId);

  if (!order) return res.status(404).json({ message: "Order not found" });
  if (order.status === "cancelled")
    return res.status(400).json({ message: "Order already cancelled" });

  const today = new Date().toISOString().split("T")[0];
  if (order.createdAt !== today)
    return res.status(400).json({ message: "Cancellation date expired" });

  order.status = "cancelled";
  const product = db.products.find((p) => p.id === order.productId);
  product.stock += order.quantity;

  writeDB(db);
  res.json({ success: true, message: "Order cancelled successfully", data: order });
});

// CHANGE STATUS
router.patch("/change-status/:orderId", (req, res) => {
  const orderId = Number(req.params.orderId);
  const db = readDB();
  const order = db.orders.find((o) => o.id === orderId);

  if (!order) return res.status(404).json({ message: "Order not found" });
  if (order.status === "cancelled" || order.status === "delivered")
    return res.status(400).json({ message: "Status update not allowed" });

  const flow = ["placed", "shipped", "delivered"];
  const currentIndex = flow.indexOf(order.status);
  order.status = flow[currentIndex + 1];

  writeDB(db);
  res.json({ success: true, message: "Status updated", data: order });
});

export default router;
