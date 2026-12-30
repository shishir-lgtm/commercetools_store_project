
import type { Request, Response, NextFunction } from "express";
import { apiRoot } from "../../client.js";
import type { CreateOrderRequest } from "../../types/orderTypes.js";

export const createOrder = async (
  req: Request<{}, {}, CreateOrderRequest>,
  res: Response,
  next: NextFunction
) => {
  try {
    const result = await apiRoot
      .orders()
      .post({
        body: req.body,
      })
      .execute();

    res.status(201).json({
      success: true,
      message: "Order created successfully",
      order: result.body,
    });
  } catch (error) {
    next(error);
  }
};
