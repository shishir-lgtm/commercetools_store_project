
import { Router } from "express";

import { createPayment } from "../controller/payment/createPayment.js";
import { getPayment } from "../controller/payment/getPayment.js";
import { updatePayment } from "../controller/payment/updatePayment.js";

const router = Router();

router.post("/", createPayment);

router.get("/:paymentId", getPayment);

router.post("/:paymentId", updatePayment);

export default router;
