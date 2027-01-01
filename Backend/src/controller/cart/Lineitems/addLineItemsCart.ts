
import type { Request, Response } from "express";
import { apiRoot } from "../../../client.js";

export async function addLineItemToCart(
  req: Request<
    { id: string },
    {},
    { productId: string; variantId: number; quantity: number }
  >,
  res: Response
): Promise<void> {
  try {
    const { id } = req.params;
    const { productId, variantId, quantity } = req.body;

    if (
      !productId ||
      !Number.isInteger(variantId) ||
      variantId < 1 ||
      !Number.isInteger(quantity) ||
      quantity < 1
    ) {
      res.status(400).json({
        success: false,
        message: "Valid productId, variantId and quantity are required",
      });
      return;
    }

    const cartResponse = await apiRoot
      .carts()
      .withId({ ID: id })
      .get()
      .execute();

    const updateResponse = await apiRoot
      .carts()
      .withId({ ID: id })
      .post({
        body: {
          version: cartResponse.body.version,
          actions: [
            {
              action: "addLineItem",
              productId,
              variantId,
              quantity,
            },
          ],
        },
      })
      .execute();

    res.status(200).json({
      success: true,
      message: "Product added to Cart successfully",
      cart: updateResponse.body,
    });
  } catch (error: any) {
    console.error("Add Line Item error:", error);

    res.status(error.statusCode || 500).json({
      success: false,
      message: "Failed to add product to Cart",
      error: error.message,
      details: error.body,
    });
  }
}
