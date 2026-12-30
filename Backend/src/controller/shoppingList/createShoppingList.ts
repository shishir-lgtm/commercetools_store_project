import type { Request, Response } from "express";
import { apiRoot } from "../../client.js";
import type { CreateShoppingListRequest } from "../../types/shoppingListTypes.js";

export async function createShoppingList(
  req: Request<{}, {}, CreateShoppingListRequest>,
  res: Response
) {
  try {
    const response = await apiRoot
      .shoppingLists()
      .post({
        body: req.body,
      })
      .execute();

    res.status(201).json({
      success: true,
      message: "Shopping List created successfully",
      shoppingList: response.body,
    });
  } catch (error: any) {
    res.status(error.statusCode || 500).json({
      success: false,
      message: error.message || "Unable to create Shopping List",
    });
  }
}