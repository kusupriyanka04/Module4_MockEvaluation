import { Router } from "express";
import { 
    addOrder,
    getOrders,
    updateOrder,
    deleteOrder
 } from "../controllers/orderController";

 export const orderRoutes = Router();

 orderRoutes.post("/add-order", addOrder);
 orderRoutes.get("/get-my-orders/:customerId", getOrders);
 orderRoutes.put("/update-order/:orderId", updateOrder);
 orderRoutes.delete("delete-order/:orderId", deleteOrder)