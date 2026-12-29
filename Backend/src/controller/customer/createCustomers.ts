
import { Request, Response } from "express";
import { apiRoot } from "../../client.js";

import {CreateCustomerRequest,} from "../../types/customerTypes.js";

// CREATE CUSTOMER
export async function createCustomer   (
  req: Request<{}, {}, CreateCustomerRequest>,
  res: Response
)  {
  try {
    const customerData = req.body;

    const response = await apiRoot
      .customers()
      .post({
        body: customerData,
      })
      .execute();

    res.status(201).json({
      success: true,
      message: "Customer created successfully",
      customer: response.body.customer,
    });
  } catch (error: any) {
    res.status(error.statusCode || 500).json({
      success: false,
      message: error.message || "Unable to create customer",
    });
  }
};



