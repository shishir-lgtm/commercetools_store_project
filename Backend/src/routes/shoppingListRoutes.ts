import { Router } from "express";

import { createShoppingList } from "../controller/shoppingList/createShoppingList.js";
import { getShoppingList } from "../controller/shoppingList/getShoppingList.js";
import { updateShoppingList } from "../controller/shoppingList/updateShoppingList.js";
import { deleteShoppingList } from "../controller/shoppingList/deleteShoppingList.js";

const router = Router();

router.post("/", createShoppingList);
router.get("/:shoppingListId", getShoppingList);
router.post("/:shoppingListId", updateShoppingList);
router.delete("/:shoppingListId", deleteShoppingList);

export default router;