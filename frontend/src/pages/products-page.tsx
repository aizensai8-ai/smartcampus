import { SearchX } from "lucide-react";
import { useMemo } from "react";
import { useSearchParams } from "react-router-dom";

import { ProductCard } from "@/components/site/product-card";
import { SectionHeading } from "@/components/site/section-heading";
import { Badge } from "@/components/ui/badge";
import { useCommerce } from "@/context/commerce-context";

export function ProductsPage() {
  const { products } = useCommerce();
  const [searchParams] = useSearchParams();
  const query = (searchParams.get("q") ?? "").trim().toLowerCase();
  const category = searchParams.get("category");

  const filteredProducts = useMemo(
    () =>
      products.filter((product) => {
        const matchesQuery =
          !query ||
          `${product.title} ${product.brand} ${product.category} ${product.shortDescription}`
            .toLowerCase()
            .includes(query);
        const matchesCategory = !category || product.category === category;
        return matchesQuery && matchesCategory;
      }),
    [category, products, query],
  );

  return (
    <section className="px-4 py-16 md:py-20">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Catalog"
          title="Discover what D-Kaido can really sell"
          description="Search-led shopping is now wired in. This page reads the search query from the navbar and turns the landing page into a working storefront shell."
        />

        <div className="mt-10 flex flex-wrap items-center gap-3">
          {query ? (
            <Badge className="rounded-full bg-rose-500/10 px-4 py-2 text-rose-600 hover:bg-rose-500/10 dark:text-rose-300">
              Search: {query}
            </Badge>
          ) : null}
          {category ? (
            <Badge variant="secondary" className="rounded-full px-4 py-2">
              Category: {category}
            </Badge>
          ) : null}
          <Badge variant="outline" className="rounded-full px-4 py-2">
            {filteredProducts.length} products
          </Badge>
        </div>

        {filteredProducts.length === 0 ? (
          <div className="mt-16 rounded-[2rem] border border-dashed border-neutral-300 bg-neutral-50 px-6 py-16 text-center dark:border-neutral-700 dark:bg-neutral-900/40">
            <SearchX className="mx-auto size-12 text-rose-500" />
            <h2 className="mt-6 text-2xl font-semibold">No matches found</h2>
            <p className="mt-3 text-muted-foreground">
              Try a different brand, product type, or category from the search
              bar above.
            </p>
          </div>
        ) : (
          <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
