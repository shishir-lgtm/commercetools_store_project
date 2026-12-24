
import { Router } from "express";
import { createCart } from "../controller/cart/createCart.js";
import {getCartById} from "../controller/cart/getCartByID.js";
import { updateCart } from "../controller/cart/updateCart.js";
import { addLineItemToCart } from "../controller/cart/addLineItemsCart.js";
import { changeLineItemQty } from "../controller/cart/changeLineItemsQty.js";
import { recalculateCart } from "../controller/cart/reCalculate.js";
import { applyDiscountCode } from "../controller/cart/applyDiscountCode.js";
import { checkDiscountValidity } from "../middleware/checkDiscountValidity.js";
import { removeDiscountCode } from "../controller/cart/removeDiscountCode.js";
import { getShippingMethods, setShippingMethod, removeShippingMethod } from "../controller/cart/shipping.js";
const router = Router();


router.post("/", createCart);
router.get("/:id", getCartById);
router.post("/id/update-key",updateCart)
router.post("/:id/line-items", addLineItemToCart);
router.patch("/:id/line-items/:productKey", changeLineItemQty);
router.post("/:id/recalculate", recalculateCart);
router.post("/:id/discount-codes",checkDiscountValidity,applyDiscountCode)
router.delete("/:id/discount-codes/:discountCodeId", removeDiscountCode);
router.get("/:id/shipping-methods", getShippingMethods);
router.put("/:id/shipping-method", setShippingMethod);
router.delete("/:id/shipping-method", removeShippingMethod);
export default router;
