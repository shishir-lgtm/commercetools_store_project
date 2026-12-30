
import { Router } from "express";

import { createOrder } from "../controller/order/createOrder.js";
import { getOrder } from "../controller/order/getOrder.js";

const router = Router();

router.post("/", createOrder);

router.get("/:orderId", getOrder);

export default router;
