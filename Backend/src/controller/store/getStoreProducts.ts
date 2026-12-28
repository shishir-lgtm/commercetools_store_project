
import type { Request, Response } from "express";
import { apiRoot } from "../../client.js";

export const getStoreProducts = async (
  req: Request,
  res: Response
) => {
  try {
    const storeKey = String(req.params.storeKey);

    const limit = Number(req.query.limit) || 20;
    const offset = Number(req.query.offset) || 0;

    // Step 1: Get products assigned to active selections in this Store
    const assignmentsResponse = await apiRoot
      .inStoreKeyWithStoreKeyValue({ storeKey })
      .productSelectionAssignments()
      .get({
        queryArgs: {
          limit,
          offset,
          withTotal: true,
        },
      })
      .execute();

    // Step 2: Extract unique product IDs
    const productIds = [
      ...new Set(
        assignmentsResponse.body.results.map(
          (assignment) => assignment.product.id
        )
      ),
    ];

    // Step 3: Fetch complete product data
    const products = await Promise.all(
      productIds.map(async (productId) => {
        const response = await apiRoot
          .products()
          .withId({ ID: productId })
          .get()
          .execute();

        return response.body;
      })
    );

    // Step 4: Return response
    res.status(200).json({
      success: true,
      total: assignmentsResponse.body.total,
      count: products.length,
      products,
    });
  } catch (error) {
    console.error("Get Store Products Error:", error);

    res.status(500).json({
      success: false,
      message: "Failed to fetch Store products",
    });
  }
};
