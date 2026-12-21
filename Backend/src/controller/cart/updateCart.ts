
import type { Request, Response } from "express";
import { apiRoot } from "../../client.js";

export async function updateCart(
  req: Request<{ id: string }>,
  res: Response
): Promise<void> {
  try {
    console.log("Update Cart Controller Reached");
    console.log("Params:", req.params);
    console.log("Body:", req.body);
    const { id } = req.params;

    // Step 1: Identify the Cart and get its latest version
    const cart = await apiRoot
      .carts()
      .withId({ ID: id })
      .get()
      .execute();

    const cartVersion = cart.body.version;

    // Step 2: Update the Cart key
    const response = await apiRoot
      .carts()
      .withId({ ID: id })
      .post({
        body: {
          version: cartVersion,
          actions: [
            {
              action: "setKey",
              key: "cart-001",
            },
          ],
        },
      })
      .execute();

    res.status(200).json({
      success: true,
      message: "Cart key updated successfully",
      cart: response.body,
    });

  } catch (error: any) {
    console.error("Update Cart error:", error);

    res.status(error.statusCode || 500).json({
      success: false,
      message: "Failed to update Cart",
      error: error.message,
      details: error.body,
    });
  }
}
