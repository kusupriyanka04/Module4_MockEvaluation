import express from "express";
import { readDB, writeDB } from "../file.js";

const router = express.Router();

router.post("/", (req, res) => {
  const db = readDB();
  const newProduct = {
    id: Date.now(),
    ...req.body
  };
  db.products.push(newProduct);
  writeDB(db);

  res.status(201).json({
    success: true,
    message: "Product added successfully",
    data: newProduct
  });
});

// GET ALL PRODUCTS
router.get("/", (req, res) => {
  const db = readDB();
  res.json({ success: true, data: db.products });
});

export default router;