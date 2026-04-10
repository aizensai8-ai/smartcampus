import { Link, useLocation } from "react-router-dom";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { useCommerce } from "@/context/commerce-context";
import { useToast } from "@/context/toast-context";

export function OrdersPage() {
  const location = useLocation();
  const { cancelOrder, orders, products, addresses, session } = useCommerce();
  const { showToast } = useToast();
  const createdOrderId = (location.state as { createdOrderId?: string } | null)?.createdOrderId;

  return (
    <section className="px-4 py-16 md:py-20">
      <div className="mx-auto max-w-7xl">
        <div className="mb-10 flex items-end justify-between gap-4">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-rose-500">
              My orders
            </p>
            <h1 className="mt-3 text-4xl font-bold tracking-tight">
              Track, cancel, or reorder
            </h1>
            {!session.isAuthenticated ? (
              <p className="mt-3 text-sm text-muted-foreground">
                Log in to see account-backed orders from the new API.
              </p>
            ) : null}
          </div>
          <Button asChild variant="outline" className="rounded-full">
            <Link to="/products">Browse more products</Link>
          </Button>
        </div>

        {createdOrderId ? (
          <div className="mb-6 rounded-[1.5rem] border border-emerald-200 bg-emerald-50 px-5 py-4 text-sm text-emerald-700 dark:border-emerald-900/60 dark:bg-emerald-950/30 dark:text-emerald-300">
            Order {createdOrderId} has been created in your backend-backed orders list.
          </div>
        ) : null}

        <div className="space-y-4">
          {orders.map((order) => {
            const address = addresses.find((entry) => entry.id === order.addressId);
            const firstItem = order.items[0];
            const firstProduct = products.find((product) => product.id === firstItem?.productId);

            return (
              <Card key={order.id} className="rounded-[1.75rem]">
                <CardContent className="flex flex-col gap-6 p-6 lg:flex-row lg:items-center lg:justify-between">
                  <div className="flex gap-4">
                    {firstProduct ? (
                      <img
                        src={firstProduct.image}
                        alt={firstProduct.title}
                        className="size-24 rounded-[1.25rem] object-cover"
                      />
                    ) : null}
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <p className="text-lg font-semibold">{order.id}</p>
                        <span className="rounded-full bg-neutral-100 px-3 py-1 text-xs font-medium dark:bg-neutral-900">
                          {order.status}
                        </span>
                      </div>
                      <p className="mt-2 text-sm text-muted-foreground">
                        Placed on {order.placedAt} • Estimated delivery {order.estimatedDelivery}
                      </p>
                      <p className="mt-3 text-sm text-muted-foreground">
                        Deliver to {address?.fullName}, {address?.city}, {address?.state}
                      </p>
                      <p className="mt-1 text-sm text-muted-foreground">
                        Contact number: {order.contactNumber}
                      </p>
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-3">
                    {order.status !== "Cancelled" ? (
                      <Button
                        variant="outline"
                        className="rounded-full"
                        onClick={async () => {
                          try {
                            await cancelOrder(order.id);
                            showToast({
                              tone: "info",
                              title: "Order cancelled",
                              description: `${order.id} has been cancelled.`,
                            });
                          } catch (err) {
                            showToast({
                              tone: "error",
                              title: "Could not cancel order",
                              description:
                                err instanceof Error ? err.message : "Please try again.",
                            });
                          }
                        }}
                      >
                        Cancel order
                      </Button>
                    ) : null}
                    <Button asChild className="rounded-full bg-rose-500 text-white hover:bg-rose-600">
                      <Link to="/products">Reorder</Link>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
