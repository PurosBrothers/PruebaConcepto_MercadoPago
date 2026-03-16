import { Router } from "express";
import { createCheckoutPreference } from "../controllers/payment.controller.js";

const router = Router();

router.post("/checkout-pro", createCheckoutPreference);

export default router;