
import type { Request, Response, NextFunction } from "express";
import { apiRoot } from "../../../client.js";

interface AddPaymentToCartRequest {
  version: number;
  paymentId: string;
}

export const addPaymentToCart = async (
  req: Request<
    { cartId: string },
    {},
    AddPaymentToCartRequest
  >,
  res: Response,
  next: NextFunction
) => {
  try {
    const { cartId } = req.params;
    const { version, paymentId } = req.body;

    const result = await apiRoot
      .carts()
      .withId({ ID: cartId })
      .post({
        body: {
          version,
          actions: [
            {
              action: "addPayment",
              payment: {
                typeId: "payment",
                id: paymentId,
              },
            },
          ],
        },
      })
      .execute();

    res.status(200).json({
      success: true,
      message: "Payment attached to cart successfully",
      cart: result.body,
    });
  } catch (error) {
    next(error);
  }
};
