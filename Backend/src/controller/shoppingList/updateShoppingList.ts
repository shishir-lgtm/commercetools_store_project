import type { Request, Response } from "express";
import { apiRoot } from "../../client.js";
import type { UpdateShoppingListRequest } from "../../types/shoppingListTypes.js";

export async function updateShoppingList(
  req: Request<{ shoppingListId: string }, {}, UpdateShoppingListRequest>,
  res: Response
) {
  try {
    const { shoppingListId } = req.params;
    const { version, actions } = req.body;

    const response = await apiRoot
      .shoppingLists()
      .withId({ ID: shoppingListId })
      .post({
        body: {
          version,
          actions,
        },
      })
      .execute();

    res.status(200).json({
      success: true,
      message: "Shopping List updated successfully",
      shoppingList: response.body,
    });
  } catch (error: any) {
    res.status(error.statusCode || 500).json({
      success: false,
      message: error.message || "Unable to update Shopping List",
    });
  }
}