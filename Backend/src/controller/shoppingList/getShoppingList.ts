import type { Request, Response } from "express";
import { apiRoot } from "../../client.js";

export async function getShoppingList(
  req: Request<{ shoppingListId: string }>,
  res: Response
) {
  try {
    const { shoppingListId } = req.params;

    const response = await apiRoot
      .shoppingLists()
      .withId({ ID: shoppingListId })
      .get()
      .execute();

    res.status(200).json({
      success: true,
      shoppingList: response.body,
    });
  } catch (error: any) {
    res.status(error.statusCode || 500).json({
      success: false,
      message: error.message || "Unable to fetch Shopping List",
    });
  }
}