
import type { CartData, CartProductUI } from "../../types/cart";

export function transformCart(cart: CartData): CartProductUI[] {
  return cart.lineItems.map((data) => ({
    id: data.id,
    productKey: data.productKey,
    name: data.name["en-GB"] ?? "Product",
    quantity: data.quantity,

    sku: data.variant.sku,
    imageUrl: data.variant.images[0]?.url ?? "",

    attributes: {
      size: data.variant.attributes.find(
        (item) => item.name === "clothing-size"
      )?.value,

      color: data.variant.attributes.find(
        (item) => item.name === "clothing-color"
      )?.value,
    },

    pricing: {
      originalPrice: data.price.value,
      discountedPrice:
        data.price.discounted?.value ?? data.price.value,
      subtotal: data.totalPrice,
    },
  }));
}
