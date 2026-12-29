import { Request, Response } from "express";
import { apiRoot } from "../../client.js";
import { DeleteCustomerRequest } from "../../types/customerTypes.js";
export    async function deleteCustomer (
  req: Request<{ customerID: string }, {}, {}, DeleteCustomerRequest>,
  res: Response
)  {
  try {
    const { customerID } = req.params;
    const { version } = req.query;

    const response = await apiRoot
      .customers()
      .withId({ ID: customerID })
      .delete({
        queryArgs: {
          version: Number(version),
        },
      })
      .execute();

    res.status(200).json({
      success: true,
      message: "Customer deleted successfully",
      customer: response.body,
    });
  } catch (error: any) {
    res.status(error.statusCode || 500).json({
      success: false,
      message: error.message || "Unable to delete customer",
    });
  }
};