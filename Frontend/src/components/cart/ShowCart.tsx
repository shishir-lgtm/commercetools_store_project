import { useEffect, useRef, useState } from "react";
import { Tag, X } from "lucide-react";

import type { CartData, CartProductUI } from "../../types/cart";

import {
  applyDiscountCode,
  removeDiscountCode,
  updateCartItemQuantity,
} from "../../services/CartService";

interface CartContentProps {
  transformedData: CartProductUI[];
  cart: CartData;
  onCartUpdate: (updatedCart: CartData) => void;
}

function formatPrice(amount: number, currency: string) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency,
  }).format(amount / 100);
}

function CartContent({
  transformedData,
  cart,
  onCartUpdate,
}: CartContentProps) {
  const [discountCode, setDiscountCode] = useState("");
  const [isApplying, setIsApplying] = useState(false);
  const [isRemoving, setIsRemoving] = useState(false);
  const [discountError, setDiscountError] = useState("");

  const [updatingLineItemId, setUpdatingLineItemId] = useState<string | null>(
    null,
  );

  const [quantityError, setQuantityError] = useState("");
  const [quantityNotice, setQuantityNotice] = useState<{
    productKey: string;
    message: string;
  } | null>(null);
  const quantityNoticeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => () => {
    if (quantityNoticeTimer.current) clearTimeout(quantityNoticeTimer.current);
  }, []);

  const selectedShippingName = cart.shippingInfo?.shippingMethodName;

  const selectedShippingLabel = selectedShippingName
    ? (selectedShippingName.en ?? Object.values(selectedShippingName)[0])
    : undefined;

  const currency = cart.totalPrice.currencyCode;

  // Update cart item quantity
  async function handleQuantityChange(
    productKey: string,
    quantity: number,
    direction: "increased" | "decreased",
  ) {
    if (quantity < 1 || updatingLineItemId) return;

    try {
      setUpdatingLineItemId(productKey);
      setQuantityError("");
      setQuantityNotice(null);
      if (quantityNoticeTimer.current) clearTimeout(quantityNoticeTimer.current);

      const response = await updateCartItemQuantity(
        cart.id,
        productKey,
        quantity,
      );

      onCartUpdate(response.cart);
      setQuantityNotice({ productKey, message: `Quantity ${direction}` });
      quantityNoticeTimer.current = setTimeout(() => setQuantityNotice(null), 2400);
    } catch (error) {
      setQuantityError(
        error instanceof Error
          ? error.message
          : "Unable to update item quantity.",
      );
    } finally {
      setUpdatingLineItemId(null);
    }
  }

  // Original subtotal
  const originalSubtotal = cart.lineItems.reduce(
    (total, item) => total + item.price.value.centAmount * item.quantity,
    0,
  );

  // Product discount
  const productDiscount = cart.lineItems.reduce((total, item) => {
    const original = item.price.value.centAmount;
    const discounted = item.price.discounted?.value.centAmount ?? original;

    return total + (original - discounted) * item.quantity;
  }, 0);

  // Applied discount code
  const appliedDiscount = cart.discountCodes?.find(
    (discount) => discount.state === "MatchesCart",
  );

  const appliedCode = appliedDiscount?.discountCode.obj?.code;

  const cartDiscount =
    cart.discountOnTotalPrice?.discountedAmount.centAmount ?? 0;

  const shippingPrice = cart.shippingInfo?.price;

  // Apply discount code
  async function handleApplyDiscount() {
    if (!discountCode.trim()) {
      setDiscountError("Please enter a discount code.");
      return;
    }

    try {
      setIsApplying(true);
      setDiscountError("");

      const response = await applyDiscountCode(cart.id, discountCode.trim());

      onCartUpdate(response.cart);
      setDiscountCode("");
    } catch (error) {
      setDiscountError(
        error instanceof Error
          ? error.message
          : "Unable to apply discount code.",
      );
    } finally {
      setIsApplying(false);
    }
  }

  // Remove applied discount code
  async function handleRemoveDiscount() {
    if (!appliedDiscount) return;

    try {
      setIsRemoving(true);
      setDiscountError("");

      const response = await removeDiscountCode(
        cart.id,
        appliedDiscount.discountCode.id,
      );

      onCartUpdate(response.cart);
    } catch (error) {
      setDiscountError(
        error instanceof Error
          ? error.message
          : "Unable to remove discount code.",
      );
    } finally {
      setIsRemoving(false);
    }
  }

  const isDiscountActionPending = isApplying || isRemoving;

  return (
    <div className="min-h-screen bg-gray-50 px-4 py-8 sm:px-6">
      <div className="mx-auto max-w-7xl">
        {/* Page Heading */}
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-gray-900 sm:text-3xl">
            Shopping Cart
          </h1>

          <p className="mt-2 text-sm text-gray-500">
            Review your selected products before checkout.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
          {/* LEFT: Cart Products */}
          <section className="space-y-5 lg:col-span-2">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold text-gray-900">
                Your Items
              </h2>

              <span className="rounded-full bg-gray-200 px-3 py-1 text-sm text-gray-700">
                {cart.totalLineItemQuantity ?? 0} Items
              </span>
            </div>

            {transformedData.length === 0 ? (
              <div className="rounded-xl border border-gray-200 bg-white p-10 text-center">
                <h3 className="font-semibold text-gray-800">
                  Your cart is empty
                </h3>

                <p className="mt-2 text-sm text-gray-500">
                  Add products to see them here.
                </p>
              </div>
            ) : (
              transformedData.map((item) => {
                const itemCurrency = item.pricing.originalPrice.currencyCode;

                const originalPrice = item.pricing.originalPrice.centAmount;

                const productDiscount = item.pricing.productDiscount;
                const cartDiscounts = item.pricing.cartDiscounts;
                const originalLinePrice = originalPrice * item.quantity;

                const isUpdating = updatingLineItemId === item.productKey;

                return (
                  <article
                    key={item.id}
                    className="flex flex-col gap-5 rounded-xl border border-gray-200 bg-white p-5 shadow-sm transition-shadow hover:shadow-md sm:flex-row sm:items-center"
                  >
                    {/* Product Image */}
                    <div className="h-40 w-full shrink-0 overflow-hidden rounded-lg bg-gray-100 sm:w-36">
                      {item.imageUrl ? (
                        <img
                          src={item.imageUrl}
                          alt={item.name}
                          className="h-full w-full object-cover"
                        />
                      ) : (
                        <div className="flex h-full items-center justify-center text-sm text-gray-400">
                          No image available
                        </div>
                      )}
                    </div>

                    {/* Product Information */}
                    <div className="flex flex-1 flex-col justify-between gap-4">
                      <div>
                        <h3 className="text-lg font-semibold text-gray-900">
                          {item.name}
                        </h3>

                        <p className="mt-1 text-sm text-gray-500">
                          SKU: {item.sku ?? "N/A"}
                        </p>

                        <p className="mt-2 text-sm text-gray-600">
                          Size: {item.attributes.size ?? "N/A"}
                          <span className="mx-2">|</span>
                          Color: {item.attributes.color ?? "N/A"}
                        </p>
                      </div>

                      {/* Quantity Controls */}
                      <div className="flex items-center gap-3">
                        <span className="text-sm font-medium text-gray-700">
                          Quantity:
                        </span>

                        <div className="flex items-center rounded-lg border border-gray-300">
                          <button
                            type="button"
                            onClick={() =>
                              handleQuantityChange(
                                item.productKey,
                                item.quantity - 1,
                                "decreased",
                              )
                            }
                            disabled={
                              item.quantity <= 1 || !!updatingLineItemId
                            }
                            className="cursor-pointer px-3 py-1.5 text-lg hover:bg-gray-100 disabled:cursor-not-allowed disabled:opacity-40"
                            aria-label="Decrease quantity"
                          >
                            -
                          </button>

                          <span className="min-w-8 text-center text-sm font-semibold">
                            {isUpdating ? "..." : item.quantity}
                          </span>

                          <button
                            type="button"
                            onClick={() =>
                              handleQuantityChange(
                                item.productKey,
                                item.quantity + 1,
                                "increased",
                              )
                            }
                            disabled={!!updatingLineItemId}
                            className="cursor-pointer px-3 py-1.5 text-lg hover:bg-gray-100 disabled:cursor-not-allowed disabled:opacity-40"
                            aria-label="Increase quantity"
                          >
                            +
                          </button>
                        </div>
                        {quantityNotice?.productKey === item.productKey && (
                          <span
                            role="status"
                            aria-live="polite"
                            className="rounded-md border border-green-200 bg-green-50 px-3 py-1.5 text-sm font-semibold text-green-800 shadow-sm"
                          >
                            {quantityNotice.message}
                          </span>
                        )}
                      </div>

                      {/* Per-product price and discount breakdown */}
                      <section
                        aria-label={`${item.name} price breakdown`}
                        className="w-full max-w-md rounded-lg border border-gray-200 bg-gray-50 p-4"
                      >
                        <div className="mb-3 flex items-center justify-between gap-3">
                          <h4 className="text-sm font-semibold text-gray-800">
                            Price breakdown
                          </h4>
                          <span
                            className={`rounded-full px-2.5 py-1 text-xs font-semibold ${
                              item.pricing.hasDiscount
                                ? "bg-green-100 text-green-800"
                                : "bg-gray-200 text-gray-600"
                            }`}
                          >
                            {item.pricing.hasDiscount
                              ? "Discount applied"
                              : "No discount applied"}
                          </span>
                        </div>

                        <dl className="space-y-2 text-sm">
                          <div className="flex justify-between gap-4">
                            <dt className="text-gray-600">
                              Original price
                              <span className="ml-1 text-xs text-gray-500">
                                ({formatPrice(originalPrice, itemCurrency)} × {item.quantity})
                              </span>
                            </dt>
                            <dd className="shrink-0 text-gray-800">
                              {formatPrice(originalLinePrice, itemCurrency)}
                            </dd>
                          </div>

                          {productDiscount && (
                            <div className="flex justify-between gap-4 text-green-700">
                              <dt>Product discount</dt>
                              <dd className="shrink-0">
                                −{formatPrice(productDiscount.amount.centAmount, itemCurrency)}
                              </dd>
                            </div>
                          )}

                          {cartDiscounts.map((discount) => (
                            <div
                              key={discount.discountId}
                              className="flex justify-between gap-4 text-green-700"
                            >
                              <dt>{discount.name ?? "Cart discount"}</dt>
                              <dd className="shrink-0">
                                −{formatPrice(discount.amount.centAmount, discount.amount.currencyCode)}
                              </dd>
                            </div>
                          ))}

                          <div className="flex justify-between gap-4 border-t border-gray-200 pt-2 font-semibold text-gray-900">
                            <dt>Final discounted price</dt>
                            <dd className="shrink-0">
                              {formatPrice(item.pricing.subtotal.centAmount, item.pricing.subtotal.currencyCode)}
                            </dd>
                          </div>
                        </dl>
                      </section>
                    </div>
                  </article>
                );
              })
            )}

            {quantityError && (
              <p className="text-sm text-red-600">{quantityError}</p>
            )}
          </section>

          {/* RIGHT: Cart Summary */}
          <aside>
            <div className="sticky top-6 space-y-6 rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
              <h2 className="text-xl font-bold text-gray-900">Cart Summary</h2>

              {/* Discount Code Section */}
              <div className="space-y-3">
                <label className="text-sm font-semibold text-gray-700">
                  Discount Code
                </label>

                {appliedDiscount ? (
                  <div className="flex items-center justify-between rounded-lg border border-green-200 bg-green-50 p-3">
                    <div className="flex items-center gap-2 text-sm text-green-700">
                      <Tag className="h-4 w-4" />

                      <div>
                        <p className="font-semibold">Discount Applied</p>

                        <p className="text-xs">
                          Code: {appliedCode ?? "Applied"}
                        </p>
                      </div>
                    </div>

                    <button
                      onClick={handleRemoveDiscount}
                      disabled={isDiscountActionPending}
                      className="rounded-md p-2 text-red-500 hover:bg-red-100 disabled:opacity-50"
                      aria-label="Remove discount code"
                    >
                      {isRemoving ? "..." : <X className="h-4 w-4" />}
                    </button>
                  </div>
                ) : (
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={discountCode}
                      onChange={(event) => setDiscountCode(event.target.value)}
                      placeholder="Enter discount code"
                      disabled={isDiscountActionPending}
                      className="min-w-0 flex-1 rounded-lg border border-gray-300 px-3 py-2 text-sm outline-none transition focus:border-gray-900 focus:ring-1 focus:ring-gray-900"
                    />

                    <button
                      onClick={handleApplyDiscount}
                      disabled={isDiscountActionPending || !discountCode.trim()}
                      className="rounded-lg bg-black px-4 py-2 text-sm font-semibold text-white transition hover:bg-gray-800 disabled:cursor-not-allowed disabled:opacity-50"
                    >
                      {isApplying ? "Applying..." : "Apply"}
                    </button>
                  </div>
                )}

                {discountError && (
                  <p className="text-sm text-red-600">{discountError}</p>
                )}
              </div>

              <div className="border-t border-gray-200" />

              {/* Price Breakdown */}
              <section
                aria-label="Price breakdown"
                className="space-y-3 text-sm"
              >
                <h3 className="font-semibold text-gray-900">Order breakdown</h3>

                <div className="flex justify-between">
                  <span className="text-gray-500">Items subtotal</span>

                  <span className="font-medium text-gray-900">
                    {formatPrice(originalSubtotal, currency)}
                  </span>
                </div>

                {productDiscount > 0 && (
                  <div className="flex justify-between text-green-700">
                    <span>Product savings</span>

                    <span>-{formatPrice(productDiscount, currency)}</span>
                  </div>
                )}

                {cartDiscount > 0 && (
                  <div className="flex justify-between text-green-700">
                    <span>
                      Cart discount{appliedCode ? ` (${appliedCode})` : ""}
                    </span>

                    <span>-{formatPrice(cartDiscount, currency)}</span>
                  </div>
                )}

                <div className="border-t border-gray-200 pt-3" />

                {cart.taxedPrice && (
                  <>
                    <div className="flex justify-between">
                      <span className="text-gray-500">Subtotal before tax</span>

                      <span>
                        {formatPrice(
                          cart.taxedPrice.totalNet.centAmount,
                          currency,
                        )}
                      </span>
                    </div>

                    <div className="flex justify-between">
                      <span className="text-gray-500">Included tax</span>

                      <span>
                        {formatPrice(
                          cart.taxedPrice.totalTax.centAmount,
                          currency,
                        )}
                      </span>
                    </div>
                  </>
                )}

                <div className="flex justify-between">
                  <span className="text-gray-500">
                    Shipping
                    {selectedShippingLabel ? ` · ${selectedShippingLabel}` : ""}
                  </span>

                  <span>
                    {shippingPrice
                      ? formatPrice(
                          shippingPrice.centAmount,
                          shippingPrice.currencyCode,
                        )
                      : "Calculated at checkout"}
                  </span>
                </div>
              </section>

              <div className="border-t border-gray-200 pt-4">
                <div className="flex justify-between text-lg font-bold text-gray-900">
                  <span>Total</span>

                  <span>
                    {formatPrice(cart.totalPrice.centAmount, currency)}
                  </span>
                </div>
              </div>

              <button
                disabled
                className="w-full cursor-not-allowed rounded-lg bg-black px-5 py-3 font-semibold text-white opacity-50"
              >
                Proceed to Checkout
              </button>

              <p className="text-center text-xs text-gray-500">
                Taxes are included in the displayed price.
              </p>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}

export default CartContent;
