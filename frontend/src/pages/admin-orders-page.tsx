import { useEffect, useState } from "react";
import { Navigate } from "react-router-dom";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { useCommerce } from "@/context/commerce-context";
import { useToast } from "@/context/toast-context";
import type { AdminOrder, OrderStatus } from "@/types/commerce";

const orderStatuses: OrderStatus[] = [
  "Processing",
  "Packed",
  "Shipped",
  "Delivered",
  "Cancelled",
];

export function AdminOrdersPage() {
  const { getAdminOrders, session, updateAdminOrderStatus } = useCommerce();
  const { showToast } = useToast();
  const [orders, setOrders] = useState<AdminOrder[]>([]);
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [updatingId, setUpdatingId] = useState("");

  useEffect(() => {
    const load = async () => {
      try {
        setIsLoading(true);
        setError("");
        setOrders(await getAdminOrders());
      } catch (err) {
        setError(err instanceof Error ? err.message : "Unable to load admin orders.");
      } finally {
        setIsLoading(false);
      }
    };

    if (session.isAuthenticated && session.role === "admin") {
      void load();
    } else {
      setIsLoading(false);
    }
  }, [getAdminOrders, session.isAuthenticated, session.role]);

  if (!session.isAuthenticated || session.role !== "admin") {
    return <Navigate to="/login" replace />;
  }

  return (
    <section className="min-h-[calc(100vh-160px)] px-4 py-16 md:py-20">
      <div className="mx-auto max-w-6xl space-y-8">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.24em] text-rose-500">
            Admin orders
          </p>
          <h1 className="mt-3 text-4xl font-bold tracking-tight">
            View and update customer orders
          </h1>
          <p className="mt-3 max-w-2xl text-muted-foreground">
            This is the private order-management view for the admin account only.
          </p>
        </div>

        {isLoading ? (
          <Card className="rounded-[2rem] border-white/60 bg-white/75 dark:border-neutral-800 dark:bg-neutral-950/80">
            <CardContent className="p-8 text-sm text-muted-foreground">
              Loading admin orders...
            </CardContent>
          </Card>
        ) : error ? (
          <Card className="rounded-[2rem] border-rose-400/40 bg-rose-500/5 dark:border-rose-500/30">
            <CardContent className="p-8 text-sm text-rose-400">{error}</CardContent>
          </Card>
        ) : (
          <div className="grid gap-5">
            {orders.map((order) => (
              <Card
                key={order.id}
                className="rounded-[2rem] border-white/60 bg-white/75 dark:border-neutral-800 dark:bg-neutral-950/80"
              >
                <CardContent className="p-6">
                  <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
                    <div>
                      <div className="flex flex-wrap items-center gap-3">
                        <h2 className="text-xl font-semibold">{order.id}</h2>
                        <span className="rounded-full bg-neutral-100 px-3 py-1 text-xs font-medium dark:bg-neutral-900">
                          {order.status}
                        </span>
                      </div>
                      <p className="mt-3 text-sm text-muted-foreground">
                        {order.customerName} • {order.customerEmail}
                      </p>
                      <p className="mt-1 text-sm text-muted-foreground">
                        Contact: {order.contactNumber} • Payment: {order.paymentMethod}
                      </p>
                      <p className="mt-1 text-sm text-muted-foreground">
                        Placed on {order.placedAt} • ETA {order.estimatedDelivery} • {order.itemCount} item(s)
                      </p>
                      <p className="mt-3 text-lg font-semibold">
                        Rs. {order.total.toLocaleString("en-IN")}
                      </p>
                    </div>

                    <div className="flex flex-wrap gap-2">
                      {orderStatuses.map((status) => (
                        <Button
                          key={status}
                          variant={status === order.status ? "default" : "outline"}
                          className="rounded-full"
                          disabled={updatingId === order.id}
                          onClick={async () => {
                            if (status === order.status) {
                              return;
                            }
                            try {
                              setUpdatingId(order.id);
                              const updated = await updateAdminOrderStatus(order.id, status);
                              setOrders((current) =>
                                current.map((entry) =>
                                  entry.id === order.id ? updated : entry,
                                ),
                              );
                              showToast({
                                tone: "success",
                                title: "Order updated",
                                description: `${order.id} is now ${status}.`,
                              });
                            } catch (err) {
                              showToast({
                                tone: "error",
                                title: "Could not update order",
                                description:
                                  err instanceof Error ? err.message : "Please try again.",
                              });
                            } finally {
                              setUpdatingId("");
                            }
                          }}
                        >
                          {status}
                        </Button>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
