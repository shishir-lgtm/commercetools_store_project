
import type { Request, Response } from "express";
import { apiRoot } from "../../../client.js";

export async function getProductProjections(
  req: Request,
  res: Response
): Promise<void> {
  try {
    const {
      key,
      currency,
      country,
      customerGroupId,
      categoryId,
      expand,
      sort,
      limit,
      offset,
    } = req.query;

    const response = await apiRoot
      .productProjections()
      .get({
        queryArgs: {
          where: [
            ...(key ? [`key="${String(key)}"`] : []),
            ...(categoryId
              ? [`categories(id="${String(categoryId)}")`]
              : []),
          ],

          ...(currency
            ? { priceCurrency: String(currency) }
            : {}),

          ...(country
            ? { priceCountry: String(country) }
            : {}),

          ...(customerGroupId
            ? { priceCustomerGroup: String(customerGroupId) }
            : {}),

          ...(expand
            ? { expand: String(expand).split(",") }
            : {}),

          ...(sort
            ? { sort: String(sort).split(",") }
            : {}),

          ...(limit ? { limit: Number(limit) } : {}),
          ...(offset ? { offset: Number(offset) } : {}),
        },
      })
      .execute();

    res.status(200).json({
      success: true,
      total: response.body.total,
      returned: response.body.results.length,
      limit: response.body.limit,
      offset: response.body.offset,
      products: response.body.results,
    });
  } catch (error: any) {
    console.error("Product Projection error:", error);

    res.status(error.statusCode || 500).json({
      success: false,
      message: "Failed to fetch product projections",
      error: error.message,
      details: error.body,
    });
  }
}
