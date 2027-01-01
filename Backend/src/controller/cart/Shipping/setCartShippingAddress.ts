
import type { Request, Response, NextFunction } from "express";
import { apiRoot } from "../../../client.js";

export const setCartShippingAddress = async (
  req: Request<{ cartId: string }, {}, { version: number }>,
  res: Response,
  next: NextFunction
) => {
  try {
    const { cartId } = req.params;
    const { version } = req.body;

    const result = await apiRoot
      .carts()
      .withId({ ID: cartId })
      .post({
        body: {
          version,
          actions: [
            {
              action: "setShippingAddress",
              address: {
                streetNumber: "1",
                streetName: "MG Road",
                building: "Test Building",
                apartment: "3rd Floor",
                city: "Noida",
                postalCode: "201301",
                region: "Uttar Pradesh",
                state: "UP",
                country: "IN",
              },
            },
          ],
        },
      })
      .execute();

    res.status(200).json({
      success: true,
      message: "Cart shipping address set successfully",
      cart: result.body,
    });
  } catch (error) {
    next(error);
  }
};
