
import { Request, Response } from "express";
import { apiRoot } from "../../client.js";
import { UpdateCustomerRequest } from "../../types/customerTypes.js";
export async function updateCustomer  (
  req: Request<{ customerID: string }, {}, UpdateCustomerRequest>,
  res: Response
){
  try {
    const { customerID } = req.params;
    const { version, actions } = req.body;

    const response = await apiRoot
      .customers()
      .withId({ ID: customerID })
      .post({
        body: {
          version,
          actions,
        },
      })
      .execute();

    res.status(200).json({
      success: true,
      message: "Customer updated successfully",
      customer: response.body,
    });
  } catch (error: any) {
    res.status(error.statusCode || 500).json({
      success: false,
      message: error.message || "Unable to update customer",
    });
  }
};