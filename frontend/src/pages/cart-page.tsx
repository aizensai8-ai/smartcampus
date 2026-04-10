import { Minus, Plus, ShoppingBag, Trash2 } from "lucide-react";
import { Link } from "react-router-dom";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { useCommerce } from "@/context/commerce-context";

export function CartPage() {
  const {
    cart,
    products,
    subtotal,
    removeFromCart,
    updateCartQuantity,
  } = useCommerce();

  const items = cart
    .map((item) => ({
      ...item,
      product: products.find((product) => product.id === item.productId),
    }))
    .filter(
      (
        item,
      ): item is typeof item & {
        product: NonNullable<typeof item.product>;
      } => Boolean(item.product),
    );

  const shippingFee = subtotal >= 5000 ? 0 : 199;
  const total = subtotal + shippingFee;

  return (
    <section className="px-4 py-16 md:py-20">
      <div className="mx-auto max-w-7xl">
        <div className="mb-10 flex items-end justify-between gap-4">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-rose-500">
              Your cart
            </p>
            <h1 className="mt-3 text-4xl font-bold tracking-tight">Ready to check out</h1>
          </div>
          <Button asChild variant="outline" className="rounded-full">
            <Link to="/products">Continue shopping</Link>
          </Button>
        </div>

        {items.length === 0 ? (
          <Card className="rounded-[2rem] border-dashed">
            <CardContent className="flex flex-col items-center px-6 py-16 text-center">
              <ShoppingBag className="size-12 text-rose-500" />
              <h2 className="mt-6 text-2xl font-semibold">Your cart is empty</h2>
              <p className="mt-3 max-w-md text-muted-foreground">
                Add a few premium finds and come back here to review them before
                checkout.
              </p>
            </CardContent>
          </Card>
        ) : (
          <div className="grid gap-8 lg:grid-cols-[1fr_360px]">
            <div className="space-y-4">
              {items.map(({ product, quantity, productId }) => (
                <Card key={productId} className="rounded-[1.75rem]">
                  <CardContent className="flex flex-col gap-5 p-6 sm:flex-row">
                    <img
                      src={product.image}
                      alt={product.title}
                      className="h-32 w-32 rounded-[1.25rem] object-cover"
                    />
                    <div className="flex-1">
                      <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
                        <div>
                          <p className="text-xl font-semibold">{product.title}</p>
                          <p className="mt-2 text-sm text-muted-foreground">
                            {product.shortDescription}
                          </p>
                        </div>
                        <p className="text-xl font-bold">
                          Rs. {(product.price * quantity).toLocaleString("en-IN")}
                        </p>
                      </div>
                      <div className="mt-5 flex flex-wrap items-center gap-3">
                        <div className="inline-flex items-center rounded-full border border-neutral-200 dark:border-neutral-800">
                          <button
                            type="button"
                            className="px-4 py-2"
                            onClick={() => updateCartQuantity(productId, quantity - 1)}
                          >
                            <Minus className="size-4" />
                          </button>
                          <span className="min-w-10 text-center text-sm font-medium">
                            {quantity}
                          </span>
                          <button
                            type="button"
                            className="px-4 py-2"
                            onClick={() => updateCartQuantity(productId, quantity + 1)}
                          >
                            <Plus className="size-4" />
                          </button>
                        </div>
                        <Button
                          variant="ghost"
                          className="rounded-full text-muted-foreground hover:text-rose-500"
                          onClick={() => removeFromCart(productId)}
                        >
                          <Trash2 className="mr-2 size-4" />
                          Remove
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            <Card className="h-fit rounded-[1.75rem]">
              <CardContent className="p-6">
                <h2 className="text-2xl font-semibold">Order summary</h2>
                <div className="mt-6 space-y-4 text-sm">
                  <div className="flex items-center justify-between">
                    <span className="text-muted-foreground">Subtotal</span>
                    <span>Rs. {subtotal.toLocaleString("en-IN")}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-muted-foreground">Shipping</span>
                    <span>{shippingFee === 0 ? "Free" : `Rs. ${shippingFee}`}</span>
                  </div>
                  <div className="flex items-center justify-between border-t pt-4 text-base font-semibold">
                    <span>Total</span>
                    <span>Rs. {total.toLocaleString("en-IN")}</span>
                  </div>
                </div>
                <Button
                  asChild
                  className="mt-6 w-full rounded-full bg-rose-500 text-white hover:bg-rose-600"
                >
                  <Link to="/checkout">Proceed to checkout</Link>
                </Button>
              </CardContent>
            </Card>
          </div>
        )}
      </div>
    </section>
  );
}
