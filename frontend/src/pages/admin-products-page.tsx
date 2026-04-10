import { useEffect, useState } from "react";
import { Navigate } from "react-router-dom";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useCommerce } from "@/context/commerce-context";
import { useToast } from "@/context/toast-context";
import type { Category, Product } from "@/types/commerce";

const categories: Category[] = ["Electronics", "Fashion", "Groceries", "Home", "Beauty"];

const emptyProduct: Product = {
  id: "",
  slug: "",
  title: "",
  category: "Home",
  brand: "",
  image: "",
  price: 499,
  originalPrice: 699,
  rating: 4.2,
  ratingsCount: 0,
  reviewsCount: 0,
  shortDescription: "",
  description: "",
  specifications: [""],
  badge: "",
  estimatedDeliveryDays: 2,
  supportEmail: "jinkazamaxui@gmail.com",
};

export function AdminProductsPage() {
  const {
    createAdminProduct,
    deleteAdminProduct,
    getAdminProducts,
    session,
    updateAdminProduct,
  } = useCommerce();
  const { showToast } = useToast();
  const [products, setProducts] = useState<Product[]>([]);
  const [form, setForm] = useState<Product>(emptyProduct);
  const [editingId, setEditingId] = useState("");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    const load = async () => {
      try {
        setIsLoading(true);
        setError("");
        setProducts(await getAdminProducts());
      } catch (err) {
        setError(err instanceof Error ? err.message : "Unable to load products.");
      } finally {
        setIsLoading(false);
      }
    };

    if (session.isAuthenticated && session.role === "admin") {
      void load();
    } else {
      setIsLoading(false);
    }
  }, [getAdminProducts, session.isAuthenticated, session.role]);

  if (!session.isAuthenticated || session.role !== "admin") {
    return <Navigate to="/login" replace />;
  }

  const resetForm = () => {
    setForm(emptyProduct);
    setEditingId("");
  };

  const specificationText = form.specifications.join("\n");

  return (
    <section className="min-h-[calc(100vh-160px)] px-4 py-16 md:py-20">
      <div className="mx-auto max-w-7xl space-y-8">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.24em] text-rose-500">
            Admin products
          </p>
          <h1 className="mt-3 text-4xl font-bold tracking-tight">
            Add, edit, and delete storefront products
          </h1>
          <p className="mt-3 max-w-2xl text-muted-foreground">
            This is your private product-control panel for the D-Kaido demo.
          </p>
        </div>

        <div className="grid gap-6 xl:grid-cols-[420px_1fr]">
          <Card className="rounded-[2rem] border-white/60 bg-white/75 dark:border-neutral-800 dark:bg-neutral-950/80">
            <CardContent className="p-6">
              <div className="space-y-5">
                <div>
                  <h2 className="text-2xl font-semibold">
                    {editingId ? "Edit product" : "Add product"}
                  </h2>
                  <p className="mt-2 text-sm text-muted-foreground">
                    Keep ids and slugs unique so routing stays clean.
                  </p>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="admin-product-id">Product id</Label>
                    <Input
                      id="admin-product-id"
                      value={form.id}
                      onChange={(event) =>
                        setForm((current) => ({ ...current, id: event.target.value }))
                      }
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="admin-product-slug">Slug</Label>
                    <Input
                      id="admin-product-slug"
                      value={form.slug}
                      onChange={(event) =>
                        setForm((current) => ({ ...current, slug: event.target.value }))
                      }
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="admin-product-title">Title</Label>
                  <Input
                    id="admin-product-title"
                    value={form.title}
                    onChange={(event) =>
                      setForm((current) => ({ ...current, title: event.target.value }))
                    }
                  />
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="admin-product-brand">Brand</Label>
                    <Input
                      id="admin-product-brand"
                      value={form.brand}
                      onChange={(event) =>
                        setForm((current) => ({ ...current, brand: event.target.value }))
                      }
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="admin-product-category">Category</Label>
                    <select
                      id="admin-product-category"
                      value={form.category}
                      onChange={(event) =>
                        setForm((current) => ({
                          ...current,
                          category: event.target.value as Category,
                        }))
                      }
                      className="flex h-12 w-full rounded-[1rem] border border-input bg-transparent px-3 py-2 text-sm outline-none"
                    >
                      {categories.map((category) => (
                        <option key={category} value={category}>
                          {category}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="admin-product-image">Image URL</Label>
                  <Input
                    id="admin-product-image"
                    value={form.image}
                    onChange={(event) =>
                      setForm((current) => ({ ...current, image: event.target.value }))
                    }
                  />
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="admin-product-price">Price</Label>
                    <Input
                      id="admin-product-price"
                      type="number"
                      value={form.price}
                      onChange={(event) =>
                        setForm((current) => ({
                          ...current,
                          price: Number(event.target.value) || 0,
                        }))
                      }
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="admin-product-original-price">Original price</Label>
                    <Input
                      id="admin-product-original-price"
                      type="number"
                      value={form.originalPrice}
                      onChange={(event) =>
                        setForm((current) => ({
                          ...current,
                          originalPrice: Number(event.target.value) || 0,
                        }))
                      }
                    />
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-3">
                  <div className="space-y-2">
                    <Label htmlFor="admin-product-rating">Rating</Label>
                    <Input
                      id="admin-product-rating"
                      type="number"
                      step="0.1"
                      value={form.rating}
                      onChange={(event) =>
                        setForm((current) => ({
                          ...current,
                          rating: Number(event.target.value) || 0,
                        }))
                      }
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="admin-product-ratings-count">Ratings</Label>
                    <Input
                      id="admin-product-ratings-count"
                      type="number"
                      value={form.ratingsCount}
                      onChange={(event) =>
                        setForm((current) => ({
                          ...current,
                          ratingsCount: Number(event.target.value) || 0,
                        }))
                      }
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="admin-product-reviews-count">Reviews</Label>
                    <Input
                      id="admin-product-reviews-count"
                      type="number"
                      value={form.reviewsCount}
                      onChange={(event) =>
                        setForm((current) => ({
                          ...current,
                          reviewsCount: Number(event.target.value) || 0,
                        }))
                      }
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="admin-product-short-description">Short description</Label>
                  <textarea
                    id="admin-product-short-description"
                    value={form.shortDescription}
                    onChange={(event) =>
                      setForm((current) => ({
                        ...current,
                        shortDescription: event.target.value,
                      }))
                    }
                    className="min-h-20 w-full rounded-[1rem] border border-input bg-transparent px-3 py-2 text-sm outline-none"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="admin-product-description">Description</Label>
                  <textarea
                    id="admin-product-description"
                    value={form.description}
                    onChange={(event) =>
                      setForm((current) => ({
                        ...current,
                        description: event.target.value,
                      }))
                    }
                    className="min-h-24 w-full rounded-[1rem] border border-input bg-transparent px-3 py-2 text-sm outline-none"
                  />
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="admin-product-badge">Badge</Label>
                    <Input
                      id="admin-product-badge"
                      value={form.badge ?? ""}
                      onChange={(event) =>
                        setForm((current) => ({ ...current, badge: event.target.value }))
                      }
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="admin-product-delivery">Delivery days</Label>
                    <Input
                      id="admin-product-delivery"
                      type="number"
                      value={form.estimatedDeliveryDays}
                      onChange={(event) =>
                        setForm((current) => ({
                          ...current,
                          estimatedDeliveryDays: Number(event.target.value) || 1,
                        }))
                      }
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="admin-product-support-email">Support email</Label>
                  <Input
                    id="admin-product-support-email"
                    value={form.supportEmail}
                    onChange={(event) =>
                      setForm((current) => ({
                        ...current,
                        supportEmail: event.target.value,
                      }))
                    }
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="admin-product-specifications">Specifications</Label>
                  <textarea
                    id="admin-product-specifications"
                    value={specificationText}
                    onChange={(event) =>
                      setForm((current) => ({
                        ...current,
                        specifications: event.target.value
                          .split("\n")
                          .map((entry) => entry.trim())
                          .filter(Boolean),
                      }))
                    }
                    className="min-h-24 w-full rounded-[1rem] border border-input bg-transparent px-3 py-2 text-sm outline-none"
                  />
                  <p className="text-xs text-muted-foreground">
                    Put one specification per line.
                  </p>
                </div>

                {error ? <p className="text-sm text-rose-500">{error}</p> : null}

                <div className="flex flex-wrap gap-3">
                  <Button
                    className="rounded-full bg-rose-500 text-white hover:bg-rose-600"
                    disabled={isSubmitting}
                    onClick={async () => {
                      try {
                        setIsSubmitting(true);
                        setError("");
                        if (editingId) {
                          const updated = await updateAdminProduct(editingId, form);
                          setProducts((current) =>
                            current.map((entry) => (entry.id === editingId ? updated : entry)),
                          );
                          showToast({
                            tone: "success",
                            title: "Product updated",
                            description: `${updated.title} was updated successfully.`,
                          });
                        } else {
                          const created = await createAdminProduct(form);
                          setProducts((current) => [...current, created]);
                          showToast({
                            tone: "success",
                            title: "Product created",
                            description: `${created.title} is now live in the storefront.`,
                          });
                        }
                        resetForm();
                      } catch (err) {
                        setError(err instanceof Error ? err.message : "Unable to save product.");
                      } finally {
                        setIsSubmitting(false);
                      }
                    }}
                  >
                    {isSubmitting ? "Saving..." : editingId ? "Update product" : "Add product"}
                  </Button>
                  <Button variant="outline" className="rounded-full" onClick={resetForm}>
                    Clear
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>

          <div className="space-y-4">
            {isLoading ? (
              <Card className="rounded-[2rem] border-white/60 bg-white/75 dark:border-neutral-800 dark:bg-neutral-950/80">
                <CardContent className="p-8 text-sm text-muted-foreground">
                  Loading products...
                </CardContent>
              </Card>
            ) : (
              products.map((product) => (
                <Card
                  key={product.id}
                  className="rounded-[2rem] border-white/60 bg-white/75 dark:border-neutral-800 dark:bg-neutral-950/80"
                >
                  <CardContent className="p-6">
                    <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
                      <div className="flex gap-4">
                        <img
                          src={product.image}
                          alt={product.title}
                          className="size-24 rounded-[1.25rem] object-cover"
                        />
                        <div>
                          <p className="text-lg font-semibold">{product.title}</p>
                          <p className="mt-1 text-sm text-muted-foreground">
                            {product.id} • {product.slug}
                          </p>
                          <p className="mt-1 text-sm text-muted-foreground">
                            {product.brand} • {product.category}
                          </p>
                          <p className="mt-1 text-sm text-muted-foreground">
                            Rs. {product.price.toLocaleString("en-IN")} • Delivery in{" "}
                            {product.estimatedDeliveryDays} day(s)
                          </p>
                        </div>
                      </div>

                      <div className="flex flex-wrap gap-3">
                        <Button
                          variant="outline"
                          className="rounded-full"
                          onClick={() => {
                            setForm(product);
                            setEditingId(product.id);
                            setError("");
                          }}
                        >
                          Edit
                        </Button>
                        <Button
                          variant="outline"
                          className="rounded-full border-rose-300 text-rose-500 hover:bg-rose-500/10"
                          onClick={async () => {
                            try {
                              await deleteAdminProduct(product.id);
                              setProducts((current) =>
                                current.filter((entry) => entry.id !== product.id),
                              );
                              if (editingId === product.id) {
                                resetForm();
                              }
                              showToast({
                                tone: "info",
                                title: "Product deleted",
                                description: `${product.title} was removed.`,
                              });
                            } catch (err) {
                              showToast({
                                tone: "error",
                                title: "Could not delete product",
                                description:
                                  err instanceof Error ? err.message : "Please try again.",
                              });
                            }
                          }}
                        >
                          Delete
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
