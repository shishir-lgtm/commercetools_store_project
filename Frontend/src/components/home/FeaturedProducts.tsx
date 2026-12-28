import { useEffect, useState } from "react";
import { ShoppingCart } from "lucide-react";

import { Badge } from "../ui/Badge";
import { Button } from "../ui/Button";
import { Card } from "../ui/Card";

import { getStoreProducts } from "../../services/storeService";
import type {
  LocalizedString,
  ProductVariant,
  StoreProduct,
} from "../../types/storeTypes";

function FeaturedProducts() {
  const [products, setProducts] = useState<StoreProduct[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string>("");

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        setError("");

        const data = await getStoreProducts("india-store");
        setProducts(data);
      } catch (error) {
        console.error("Error fetching products:", error);
        setError("Unable to load products. Please try again later.");
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  const getProductName = (
    name: LocalizedString,
  ): string => {
    return (
      name?.["en-GB"] ||
      name?.["en-US"] ||
      Object.values(name || {})[0] ||
      "Unnamed Product"
    );
  };

  const getProductPrice = (variant?: ProductVariant) => {
    const prices = variant?.prices;
    if (!Array.isArray(prices) || prices.length === 0) return null;

    const price =
      prices.find(
        (item) => item.value.currencyCode === "INR" && item.country === "IN",
      ) || prices.find((item) => item.value.currencyCode === "INR");

    if (!price) return null;

    return {
      currentPrice:
        (price.discounted?.value.centAmount ?? price.value.centAmount) / 100,

      oldPrice: price.value.centAmount / 100,

      hasDiscount: Boolean(price.discounted),
    };
  };

  if (loading) {
    return (
      <section className="mx-auto max-w-7xl px-6 py-16">
        <h2 className="mb-8 text-3xl font-bold">Featured Products</h2>
        <p>Loading products...</p>
      </section>
    );
  }

  if (error) {
    return (
      <section className="mx-auto max-w-7xl px-6 py-16">
        <p className="text-red-500">{error}</p>
      </section>
    );
  }

  return (
    <section className="mx-auto max-w-7xl px-6 py-16">
      <div className="mb-8 flex items-end justify-between">
        <div>
          <p className="text-sm font-semibold uppercase tracking-widest text-primary">
            Our Collection
          </p>

          <h2 className="mt-2 text-3xl font-bold">Featured Products</h2>
        </div>

        <Button variant="outline">View All</Button>
      </div>

      {products.length === 0 ? (
        <p>No products available in this Store.</p>
      ) : (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {products.map((product) => {
            const currentProduct = product.masterData?.current;
            const variant = currentProduct?.masterVariant;

            const productName = getProductName(currentProduct?.name || {});

            const productPrice = getProductPrice(variant);
            const image = variant?.images?.[0]?.url;

            return (
              <Card
                key={product.id}
                className="overflow-hidden border-0 shadow-sm"
              >
                <div className="relative h-64 overflow-hidden bg-gray-100">
                  {image ? (
                    <img
                      src={image}
                      alt={productName}
                      className="h-full w-full object-cover transition-transform duration-300 hover:scale-105"
                    />
                  ) : (
                    <div className="flex h-full items-center justify-center text-gray-400">
                      No image available
                    </div>
                  )}

                  {productPrice?.hasDiscount && (
                    <Badge className="absolute left-3 top-3">SALE</Badge>
                  )}
                </div>

                <div className="space-y-3 p-4">
                  <h3 className="font-semibold">{productName}</h3>

                  {productPrice ? (
                    <div className="flex items-center gap-3">
                      <span className="font-bold">
                        ₹{productPrice.currentPrice.toLocaleString("en-IN")}
                      </span>

                      {productPrice.hasDiscount && (
                        <span className="text-sm text-gray-400 line-through">
                          ₹{productPrice.oldPrice.toLocaleString("en-IN")}
                        </span>
                      )}
                    </div>
                  ) : (
                    <p className="text-sm text-gray-500">Price unavailable</p>
                  )}

                  <Button className="w-full gap-2">
                    <ShoppingCart className="h-4 w-4" />
                    Add to Cart
                  </Button>
                </div>
              </Card>
            );
          })}
        </div>
      )}
    </section>
  );
}

export default FeaturedProducts;
