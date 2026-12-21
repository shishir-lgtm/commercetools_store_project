
import { Router } from "express";

import {
  createCartDiscount,
  getCartDiscounts,
  getCartDiscountByKey,
} from "../controller/discount/cartDiscount.js";

const router = Router();

router.post("/", createCartDiscount);
router.get("/", getCartDiscounts);
router.get("/:key", getCartDiscountByKey);

export default router;
