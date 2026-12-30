
import type { Request, Response, NextFunction } from "express";
import { apiRoot } from "../../client.js";
import type { CreatePaymentRequest } from "../../types/paymentTypes.js";

export const createPayment = async (
  req: Request<{}, {}, CreatePaymentRequest>,
  res: Response,
  next: NextFunction
) => {
  try {
    const result = await apiRoot
      .payments()
      .post({
        body: req.body,
      })
      .execute();

    res.status(201).json({
      success: true,
      message: "Payment created successfully",
      payment: result.body,
    });
  } catch (error) {
    next(error);
  }
};
