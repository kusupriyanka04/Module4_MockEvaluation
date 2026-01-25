import { Router } from "express";
import { 
    addOrder,
    getOrders,
    updateOrder,
    deleteOrder
 } from "../controllers/orderController";

 export const orderRoutes = Router();

 router.post("/add-order", addOrder);
 router.get("/get-my-orders/:customerId", getOrders);
 router.put("/update-order/:orderId", updateOrder);
 router.delete("delete-order/:orderId", deleteOrder)