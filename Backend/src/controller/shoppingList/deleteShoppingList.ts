import type { Request, Response } from "express";
import { apiRoot } from "../../client.js";

export async function deleteShoppingList(
  req: Request<{ shoppingListId: string }>,
  res: Response
) {
  try {
    const { shoppingListId } = req.params;
    const version = Number(req.query.version);

    if (!Number.isInteger(version) || version < 1) {
      return res.status(400).json({
        success: false,
        message: "A valid Shopping List version is required",
      });
    }

    const response = await apiRoot
      .shoppingLists()
      .withId({ ID: shoppingListId })
      .delete({
        queryArgs: { version },
      })
      .execute();

    res.status(200).json({
      success: true,
      message: "Shopping List deleted successfully",
      shoppingList: response.body,
    });
  } catch (error: any) {
    res.status(error.statusCode || 500).json({
      success: false,
      message: error.message || "Unable to delete Shopping List",
    });
  }
}