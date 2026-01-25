import { Router } from "express";
import { deleteCustomer, registerCustomer } from "../controllers/customerController";

export const router = Router();

router.post("/register", registerCustomer);
router.delete("/:customerId", deleteCustomer);

