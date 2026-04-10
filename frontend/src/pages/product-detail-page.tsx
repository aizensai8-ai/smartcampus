import { ShieldCheck, ShoppingCart, Truck } from "lucide-react";
import { Link, Navigate, useParams } from "react-router-dom";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { useCommerce } from "@/context/commerce-context";
import { useToast } from "@/context/toast-context";

export function ProductDetailPage() {
  const { slug } = useParams();
  const { products, addToCart } = useCommerce();
  const { showToast } = useToast();
  const product = products.find((entry) => entry.slug === slug);

  if (!product) {
    return <Navigate to="/products" replace />;
  }

  const discount = Math.round(
    ((product.originalPrice - product.price) / product.originalPrice) * 100,
  );
  const deliveryDate = new Date();
  deliveryDate.setDate(deliveryDate.getDate() + product.estimatedDeliveryDays);

  return (
    <section className="px-4 py-16 md:py-20">
      <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[1.15fr_0.85fr]">
        <Card className="overflow-hidden rounded-[2rem] border-neutral-200/80 bg-white/90 shadow-sm shadow-black/5 backdrop-blur dark:border-neutral-800 dark:bg-neutral-950/80">
          <CardContent className="p-0">
            <div className="grid gap-0 md:grid-cols-[1.05fr_0.95fr]">
              <div className="bg-gradient-to-br from-rose-50 via-white to-orange-50 p-8 dark:from-neutral-900 dark:via-neutral-950 dark:to-neutral-900">
                <div className="mx-auto aspect-square max-w-[430px] overflow-hidden rounded-[2rem] bg-white p-6 shadow-inner shadow-rose-100/50 dark:bg-neutral-900">
                  <img
                    src={product.image}
                    alt={product.title}
                    className="size-full object-cover"
                  />
                </div>
              </div>
              <div className="space-y-6 p-8">
                <div className="flex flex-wrap gap-2">
                  {product.badge ? (
                    <Badge className="rounded-full bg-rose-500/10 px-3 py-1 text-rose-600 hover:bg-rose-500/10 dark:text-rose-300">
                      {product.badge}
                    </Badge>
                  ) : null}
                  <Badge variant="secondary" className="rounded-full px-3 py-1">
                    {product.category}
                  </Badge>
                </div>
                <div>
                  <p className="text-sm uppercase tracking-[0.2em] text-muted-foreground">
                    {product.brand}
                  </p>
                  <h1 className="mt-2 text-4xl font-bold tracking-tight">
                    {product.title}
                  </h1>
                  <p className="mt-4 text-lg text-muted-foreground">
                    {product.description}
                  </p>
                </div>

                <div className="rounded-[1.5rem] border border-neutral-200 bg-neutral-50 p-5 dark:border-neutral-800 dark:bg-neutral-900/60">
                  <div className="flex items-center gap-3">
                    <p className="text-3xl font-bold">
                      Rs. {product.price.toLocaleString("en-IN")}
                    </p>
                    <span className="text-muted-foreground line-through">
                      Rs. {product.originalPrice.toLocaleString("en-IN")}
                    </span>
                    <span className="font-medium text-emerald-600">{discount}% off</span>
                  </div>
                  <div className="mt-3 flex items-center gap-2 text-sm text-muted-foreground">
                    <ShieldCheck className="size-4 text-rose-500" />
                    D-Kaido assured quality and secure checkout.
                  </div>
                </div>

                <div className="grid gap-3 sm:grid-cols-2">
                  <Button
                    className="rounded-full bg-rose-500 py-6 text-base text-white hover:bg-rose-600"
                    onClick={async () => {
                      try {
                        await addToCart(product.id);
                        showToast({
                          tone: "success",
                          title: "Added to cart",
                          description: `${product.title} is ready for checkout.`,
                        });
                      } catch (err) {
                        showToast({
                          tone: "error",
                          title: "Could not add to cart",
                          description:
                            err instanceof Error ? err.message : "Please try again.",
                        });
                      }
                    }}
                  >
                    <ShoppingCart className="mr-2 size-4" />
                    Add to cart
                  </Button>
                  <Button asChild variant="outline" className="rounded-full py-6 text-base">
                    <Link to="/checkout">Buy now</Link>
                  </Button>
                </div>

                <div className="rounded-[1.5rem] border border-dashed border-neutral-300 p-5 dark:border-neutral-700">
                  <div className="flex items-center gap-3">
                    <Truck className="size-5 text-rose-500" />
                    <div>
                      <p className="font-medium">Estimated delivery</p>
                      <p className="text-sm text-muted-foreground">
                        Arrives by {deliveryDate.toLocaleDateString("en-IN", {
                          weekday: "short",
                          month: "short",
                          day: "numeric",
                        })}
                      </p>
                    </div>
                  </div>
                  <p className="mt-4 text-sm text-muted-foreground">
                    Need help before checkout? Reach our team via{" "}
                    <Link className="font-medium text-rose-500 hover:underline" to="/contact">
                      support
                    </Link>{" "}
                    or email jinkazamaxui@gmail.com.
                  </p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="space-y-6">
          <Card className="rounded-[2rem] border-neutral-200/80 dark:border-neutral-800">
            <CardContent className="p-8">
              <h2 className="text-2xl font-semibold">Highlights</h2>
              <ul className="mt-6 space-y-4 text-sm text-muted-foreground">
                {product.specifications.map((spec) => (
                  <li
                    key={spec}
                    className="rounded-2xl border border-neutral-200 bg-neutral-50 px-4 py-3 dark:border-neutral-800 dark:bg-neutral-900"
                  >
                    {spec}
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
          <Card className="rounded-[2rem] border-neutral-200/80 dark:border-neutral-800">
            <CardContent className="p-8">
              <h2 className="text-2xl font-semibold">Why it stands out</h2>
              <p className="mt-4 text-sm leading-7 text-muted-foreground">
                This product page is ready for backend wiring later, but even now
                it behaves like a real storefront surface with pricing, delivery,
                cart actions, and support touchpoints.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
