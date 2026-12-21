
import type { Request, Response } from "express";
import type { CartDiscountDraft } from "@commercetools/platform-sdk";
import { apiRoot } from "../../client.js";

// Create Cart Discount
export async function createCartDiscount(
  req: Request<{}, {}, CartDiscountDraft>,
  res: Response
): Promise<void> {
  try {
    const discountData = req.body;

    if (
      !discountData.name ||
      !discountData.value ||
      !discountData.cartPredicate ||
      !discountData.target ||
      !discountData.sortOrder
    ) {
      res.status(400).json({
        success: false,
        message: "Required Cart Discount fields are missing",
      });
      return;
    }

    const response = await apiRoot
      .cartDiscounts()
      .post({
        body: discountData,
      })
      .execute();

    res.status(201).json({
      success: true,
      message: "Cart Discount created successfully",
      cartDiscount: response.body,
    });
  } catch (error: any) {
    console.error("Create Cart Discount error:", error);

    res.status(error.statusCode || 500).json({
      success: false,
      message: "Failed to create Cart Discount",
      error: error.message,
      details: error.body,
    });
  }
}

// Get all Cart Discounts
export async function getCartDiscounts(
  req: Request,
  res: Response
): Promise<void> {
  try {
    const { limit, offset } = req.query;

    const response = await apiRoot
      .cartDiscounts()
      .get({
        queryArgs: {
          limit: limit ? Number(limit) : 20,
          offset: offset ? Number(offset) : 0,
        },
      })
      .execute();

    res.status(200).json({
      success: true,
      total: response.body.total,
      returned: response.body.results.length,
      cartDiscounts: response.body.results,
    });
  } catch (error: any) {
    console.error("Get Cart Discounts error:", error);

    res.status(error.statusCode || 500).json({
      success: false,
      message: "Failed to fetch Cart Discounts",
      error: error.message,
      details: error.body,
    });
  }
}

// Get Cart Discount by key
export async function getCartDiscountByKey(
  req: Request<{ key: string }>,
  res: Response
): Promise<void> {
  try {
    const { key } = req.params;

    const response = await apiRoot
      .cartDiscounts()
      .withKey({ key })
      .get()
      .execute();

    res.status(200).json({
      success: true,
      cartDiscount: response.body,
    });
  } catch (error: any) {
    console.error("Get Cart Discount by key error:", error);

    res.status(error.statusCode || 500).json({
      success: false,
      message: "Failed to fetch Cart Discount",
      error: error.message,
      details: error.body,
    });
  }
}
