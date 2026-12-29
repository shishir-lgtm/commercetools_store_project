
import { Request, Response } from "express";
import { apiRoot } from "../../client.js";
export async function getCustomerById  (
  req: Request<{ customerID: string }>,
  res: Response
)  {
  try {
    const { customerID } = req.params;
    

    const response = await apiRoot
      .customers()
      .withId({ ID: customerID })
      .get()
      .execute();

    res.status(200).json({
      success: true,
      customer: response.body,
    });
  } catch (error: any) {
    res.status(error.statusCode || 500).json({
      success: false,
      message: error.message || "Unable to fetch customer",
    });
  }
};