
import type { Request, Response, NextFunction } from "express";
import { apiRoot } from "../../client.js";

export const getOrder = async (
  req: Request<{ orderId: string }>,
  res: Response,
  next: NextFunction
) => {
  try {
    const { orderId } = req.params;

    const result = await apiRoot
      .orders()
      .withId({ ID: orderId })
      .get()
      .execute();

    res.status(200).json({
      success: true,
      order: result.body,
    });
  } catch (error) {
    next(error);
  }
};
