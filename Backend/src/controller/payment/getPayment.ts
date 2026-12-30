
import type { Request, Response, NextFunction } from "express";
import { apiRoot } from "../../client.js";

export const getPayment = async (
  req: Request<{ paymentId: string }>,
  res: Response,
  next: NextFunction
) => {
  try {
    const { paymentId } = req.params;

    const result = await apiRoot
      .payments()
      .withId({ ID: paymentId })
      .get()
      .execute();

    res.status(200).json({
      success: true,
      payment: result.body,
    });
  } catch (error) {
    next(error);
  }
};
