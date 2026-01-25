import { Router } from "express";
import { deleteCustomer, registerCustomer } from "../controllers/customerController";

export const customerRoutes = Router();

router.post("/register", registerCustomer);
router.delete("/:customerId", deleteCustomer);

