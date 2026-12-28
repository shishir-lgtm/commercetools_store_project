
import { Router } from "express";
import { getStoreProducts } from "../controller/store/getStoreProducts.js";

const router = Router();

router.get("/:storeKey/products", getStoreProducts);

export default router;
