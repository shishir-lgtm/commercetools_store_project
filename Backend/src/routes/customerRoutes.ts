import { createCustomer } from "../controller/customer/createCustomers.js";
import { getCustomerById } from "../controller/customer/getCustomers.js";
import { updateCustomer } from "../controller/customer/updateCutomers.js";
import { deleteCustomer } from "../controller/customer/deleteCustomers.js";
import { Router } from "express";
const router =Router()
router.post("/",createCustomer);
router.get("/:customerID",getCustomerById);
router.post("/:customerID",updateCustomer)
router.delete("/:customerID",deleteCustomer)
export default router;