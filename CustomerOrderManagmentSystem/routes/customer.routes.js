import { Router } from "express";
import { deleteCustomer, registerCustomer } from "../controllers/customerController";

export const customerRoutes = Router();

customerRoutes.post("/register", registerCustomer);
customerRoutes.delete("/:customerId", deleteCustomer);

