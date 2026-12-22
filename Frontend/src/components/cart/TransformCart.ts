
import type { CartData, CartProductUI } from "../../types/cart";

export function transformCart(cart: CartData): CartProductUI[] {
  return cart.lineItems.map((data) => {
    const productDiscount = data.price.discounted
      ? {
          discountId: data.price.discounted.discount?.id,
          amount: {
            ...data.price.value,
            centAmount:
              (data.price.value.centAmount -
                data.price.discounted.value.centAmount) *
              data.quantity,
          },
        }
      : undefined;

    // Quantity-specific prices are the most precise allocation when present.
    const discountAllocations = data.discountedPricePerQuantity?.length
      ? data.discountedPricePerQuantity
      : data.discountedPrice
        ? [{ quantity: data.quantity, discountedPrice: data.discountedPrice }]
        : [];

    const cartDiscountsById = new Map<
      string,
      { discountId: string; name?: string; amount: CartProductUI["pricing"]["subtotal"] }
    >();

    for (const allocation of discountAllocations) {
      for (const includedDiscount of allocation.discountedPrice.includedDiscounts ?? []) {
        const discountId = includedDiscount.discount.id;
        const existing = cartDiscountsById.get(discountId);
        const nameRecord = includedDiscount.discount.obj?.name;
        const name = nameRecord?.["en-GB"] ?? nameRecord?.en ?? Object.values(nameRecord ?? {})[0];
        const amount = includedDiscount.discountedAmount.centAmount * allocation.quantity;

        cartDiscountsById.set(discountId, {
          discountId,
          name: existing?.name ?? name,
          amount: {
            ...includedDiscount.discountedAmount,
            centAmount: (existing?.amount.centAmount ?? 0) + amount,
          },
        });
      }
    }

    const cartDiscounts = [...cartDiscountsById.values()];

    return {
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
        productDiscount,
        cartDiscounts,
        hasDiscount: !!data.price.discounted || cartDiscounts.length > 0,
      },
    };
  });
}
