
import type { Request, Response, NextFunction } from "express";
import { apiRoot } from "../../client.js";
import type { UpdatePaymentRequest } from "../../types/paymentTypes.js";

export const updatePayment = async (
  req: Request<{ paymentId: string }, {}, UpdatePaymentRequest>,
  res: Response,
  next: NextFunction
) => {
  try {
    const { paymentId } = req.params;
    const { version, actions } = req.body;

    const result = await apiRoot
      .payments()
      .withId({ ID: paymentId })
      .post({
        body: {
          version,
          actions,
        },
      })
      .execute();

    res.status(200).json({
      success: true,
      message: "Payment updated successfully",
      payment: result.body,
    });
  } catch (error) {
    next(error);
  }
};
