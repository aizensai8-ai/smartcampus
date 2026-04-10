import { motion } from "framer-motion";
import { Heart, ShieldCheck, Star } from "lucide-react";
import { useMemo, useState } from "react";
import { Link } from "react-router-dom";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { useCommerce } from "@/context/commerce-context";
import { useToast } from "@/context/toast-context";
import { cn } from "@/lib/utils";
import type { Product } from "@/types/commerce";

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const { addToCart } = useCommerce();
  const { showToast } = useToast();
  const [liked, setLiked] = useState(false);
  const [imageFailed, setImageFailed] = useState(false);

  const discount = useMemo(
    () => Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100),
    [product.originalPrice, product.price],
  );

  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -8 }}
    >
      <Card className="group overflow-hidden rounded-[1.75rem] border-neutral-200/80 bg-white/90 shadow-sm shadow-black/5 transition-shadow duration-500 hover:shadow-[0_30px_70px_-28px_rgba(244,63,94,0.32)] backdrop-blur dark:border-neutral-800 dark:bg-neutral-950/80">
        <CardContent className="p-0">
        <div className="relative overflow-hidden border-b border-neutral-200/80 bg-gradient-to-br from-rose-50 via-white to-orange-50 p-6 dark:border-neutral-800 dark:from-neutral-900 dark:via-neutral-950 dark:to-neutral-900">
          <button
            type="button"
            aria-label="Wishlist item"
            onClick={() => setLiked((current) => !current)}
            className={cn(
              "absolute right-4 top-4 inline-flex size-10 items-center justify-center rounded-full border bg-white/80 text-muted-foreground backdrop-blur transition hover:text-rose-500 dark:border-neutral-800 dark:bg-black/70",
              liked && "text-rose-500",
            )}
          >
            <Heart className={cn("size-4", liked && "fill-current")} />
          </button>
          <div className="mx-auto aspect-square max-w-[220px] overflow-hidden rounded-[1.5rem] bg-white p-4 shadow-inner shadow-rose-100/60 dark:bg-neutral-900">
            {imageFailed ? (
              <div className="flex size-full flex-col items-center justify-center rounded-[1.2rem] bg-gradient-to-br from-rose-100 via-white to-orange-100 px-5 text-center dark:from-neutral-800 dark:via-neutral-900 dark:to-neutral-800">
                <span className="text-5xl">🛍️</span>
                <p className="mt-4 line-clamp-2 text-sm font-semibold text-neutral-800 dark:text-neutral-100">
                  {product.title}
                </p>
                <p className="mt-1 text-xs uppercase tracking-[0.24em] text-rose-500">
                  {product.category}
                </p>
              </div>
            ) : (
              <img
                src={product.image}
                alt={product.title}
                onError={() => setImageFailed(true)}
                className="size-full object-cover transition duration-700 group-hover:scale-110 group-hover:rotate-[1.5deg]"
              />
            )}
          </div>
        </div>
        <div className="space-y-5 p-6">
          <div className="flex flex-wrap items-center gap-2">
            {product.badge ? (
              <Badge className="rounded-full bg-rose-500/10 px-3 py-1 text-rose-600 hover:bg-rose-500/10 dark:text-rose-300">
                {product.badge}
              </Badge>
            ) : null}
            <Badge variant="secondary" className="rounded-full px-3 py-1">
              {product.category}
            </Badge>
          </div>

          <div className="space-y-2">
            <Link
              to={`/product/${product.slug}`}
              className="line-clamp-2 text-xl font-semibold tracking-tight transition hover:text-rose-500"
            >
              {product.title}
            </Link>
            <p className="line-clamp-2 text-sm text-muted-foreground">
              {product.shortDescription}
            </p>
          </div>

          <div className="flex items-center gap-3 text-sm text-muted-foreground">
            <div className="inline-flex items-center gap-1 rounded-full bg-emerald-500 px-2.5 py-1 text-white">
              <span>{product.rating.toFixed(1)}</span>
              <Star className="size-3 fill-current" />
            </div>
            <span>
              {product.ratingsCount.toLocaleString("en-IN")} ratings
            </span>
          </div>

          <div className="flex items-end justify-between gap-4">
            <div>
              <p className="text-2xl font-bold">
                Rs. {product.price.toLocaleString("en-IN")}
              </p>
              <div className="mt-1 flex items-center gap-2 text-sm">
                <span className="text-muted-foreground line-through">
                  Rs. {product.originalPrice.toLocaleString("en-IN")}
                </span>
                <span className="font-medium text-emerald-600">{discount}% off</span>
              </div>
            </div>
            <div className="inline-flex items-center gap-1 rounded-full bg-neutral-100 px-3 py-1 text-xs font-medium text-muted-foreground dark:bg-neutral-900">
              <ShieldCheck className="size-3.5 text-rose-500" />
              D-Kaido assured
            </div>
          </div>

          <div className="flex gap-3">
            <Button
              className="flex-1 rounded-full bg-rose-500 text-white hover:bg-rose-600"
              onClick={async () => {
                try {
                  await addToCart(product.id);
                  showToast({
                    tone: "success",
                    title: "Added to cart",
                    description: `${product.title} is now in your cart.`,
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
              Add to cart
            </Button>
            <Button asChild variant="outline" className="rounded-full">
              <Link to={`/product/${product.slug}`}>View details</Link>
            </Button>
          </div>
        </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}
