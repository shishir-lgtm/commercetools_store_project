import type { Request, Response, NextFunction } from "express";
import { apiRoot } from "../client.js";

export async function checkDiscountValidity(
  req: Request,
  res: Response,
  next: NextFunction,
) {
  try {
    const { discountCode } = req.body;
    console.log("received discount code is",discountCode)

    // 1. Validate input
    if (!discountCode || typeof discountCode !== "string") {
      return res.status(400).json({
        success: false,
        message: "Please provide a valid discount code.",
      });
    }

    const code = discountCode.trim();

    // 2. Find discount code in commercetools
    const response = await apiRoot
      .discountCodes()
      .get({
        queryArgs: {
          where: [`code="${code}"`],
        },
      })
      .execute();

    const discount = response.body.results[0];

    // 3. Check whether code exists
    if (!discount) {
      return res.status(404).json({
        success: false,
        message: "Invalid discount code.",
      });
    }

    // 4. Check whether code is active
    if (!discount.isActive) {
      return res.status(400).json({
        success: false,
        message: "This discount code is inactive.",
      });
    }

    const currentDate = new Date();

    // 5. Check whether code has expired
    if (
      discount.validUntil &&
      new Date(discount.validUntil) <= currentDate
    ) {
      return res.status(400).json({
        success: false,
        message: "This discount code has expired.",
      });
    }

    // 6. Check whether code is not yet valid
    if (
      discount.validFrom &&
      new Date(discount.validFrom) > currentDate
    ) {
      return res.status(400).json({
        success: false,
        message: "This discount code is not active yet.",
      });
    }

    // 7. Code passed preliminary validation
    res.locals.discountCode = discount;
    next();
  } catch (error) {
    console.error("Discount validation error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to validate discount code.",
    });
  }
}