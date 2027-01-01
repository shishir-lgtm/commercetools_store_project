
import type { Request, Response } from "express";
import { apiRoot } from "../../../client.js";

export async function changeLineItemQty(
  req: Request<
    { id: string; productKey: string },
    {},
    { quantity: number }
  >,
  res: Response
): Promise<void> {
  try {
    const { id, productKey } = req.params;
    const { quantity } = req.body;

    if (!productKey || !Number.isInteger(quantity) || quantity < 1) {
      res.status(400).json({
        success: false,
        message: "Valid productKey and quantity are required",
      });
      return;
    }

    // Fetch the latest Cart
    const cartResponse = await apiRoot
      .carts()
      .withId({ ID: id })
      .get()
      .execute();

    // Find the matching Line Item using productKey
    const lineItem = cartResponse.body.lineItems.find(
      (item) => item.productKey === productKey
    );

    if (!lineItem) {
      res.status(404).json({
        success: false,
        message: "Product not found in Cart",
      });
      return;
    }

    // Update Cart Line Item quantity
    const updateResponse = await apiRoot
      .carts()
      .withId({ ID: id })
      .post({
        body: {
          version: cartResponse.body.version,
          actions: [
            {
              action: "changeLineItemQuantity",
              lineItemId: lineItem.id,
              quantity,
            },
          ],
        },
      })
      .execute();

    res.status(200).json({
      success: true,
      message: "Cart item quantity updated successfully",
      cart: updateResponse.body,
    });
  } catch (error: any) {
    console.error("Change Line Item Quantity error:", error);

    res.status(error.statusCode || 500).json({
      success: false,
      message: "Failed to update Cart item quantity",
      error: error.message,
      details: error.body,
    });
  }
}
