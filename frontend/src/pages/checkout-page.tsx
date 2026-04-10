import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useCommerce } from "@/context/commerce-context";
import { useToast } from "@/context/toast-context";

export function CheckoutPage() {
  const navigate = useNavigate();
  const { addresses, cart, placeOrder, products, session, subtotal } = useCommerce();
  const { showToast } = useToast();
  const defaultAddress = addresses.find((address) => address.isDefault) ?? addresses[0];
  const [addressId, setAddressId] = useState(defaultAddress?.id ?? "");
  const [contactNumber, setContactNumber] = useState(defaultAddress?.phone ?? "");
  const [paymentMethod, setPaymentMethod] = useState("UPI");
  const [message, setMessage] = useState("");

  useEffect(() => {
    if (!addressId && defaultAddress) {
      setAddressId(defaultAddress.id);
    }
  }, [addressId, defaultAddress]);

  const checkoutItems = useMemo(
    () =>
      cart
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
        ),
    [cart, products],
  );

  const shippingFee = subtotal >= 5000 ? 0 : 199;
  const total = subtotal + shippingFee;
  const estimatedArrival = new Date();
  estimatedArrival.setDate(estimatedArrival.getDate() + 3);

  const handlePlaceOrder = async () => {
    if (!session.isAuthenticated) {
      setMessage("Please log in before checkout.");
      return;
    }
    if (!addressId || !contactNumber) {
      setMessage("Choose an address and contact number before placing the order.");
      return;
    }

    try {
      const orderId = await placeOrder({ addressId, contactNumber, paymentMethod });
      if (!orderId) {
        setMessage("Your cart is empty. Add items before checkout.");
        return;
      }
      showToast({
        tone: "success",
        title: "Order placed",
        description: `${orderId} has been placed successfully.`,
      });
      navigate("/orders", { state: { createdOrderId: orderId } });
    } catch (err) {
      setMessage(err instanceof Error ? err.message : "Unable to place order.");
      showToast({
        tone: "error",
        title: "Checkout failed",
        description:
          err instanceof Error ? err.message : "Unable to place order.",
      });
    }
  };

  return (
    <section className="px-4 py-16 md:py-20">
      <div className="mx-auto max-w-7xl">
        <div className="mb-10">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-rose-500">
            Checkout
          </p>
          <h1 className="mt-3 text-4xl font-bold tracking-tight">Review and place order</h1>
          {!session.isAuthenticated ? (
            <p className="mt-3 text-sm text-muted-foreground">
              Log in first so your order, address, and cart can be saved to the backend.
            </p>
          ) : null}
        </div>

        <div className="grid gap-8 lg:grid-cols-[1fr_360px]">
          <div className="space-y-6">
            <Card className="rounded-[1.75rem]">
              <CardContent className="p-6">
                <h2 className="text-2xl font-semibold">Shipping address</h2>
                <div className="mt-5 space-y-3">
                  {addresses.map((address) => (
                    <label
                      key={address.id}
                      className="flex cursor-pointer items-start gap-3 rounded-[1.25rem] border border-neutral-200 p-4 transition hover:border-rose-300 dark:border-neutral-800 dark:hover:border-rose-400"
                    >
                      <input
                        type="radio"
                        name="shipping-address"
                        checked={addressId === address.id}
                        onChange={() => {
                          setAddressId(address.id);
                          setContactNumber(address.phone);
                        }}
                        className="mt-1"
                      />
                      <div>
                        <div className="flex items-center gap-2">
                          <p className="font-medium">{address.fullName}</p>
                          {address.isDefault ? (
                            <span className="rounded-full bg-rose-500/10 px-2 py-1 text-xs font-medium text-rose-600 dark:text-rose-300">
                              Default
                            </span>
                          ) : null}
                        </div>
                        <p className="mt-2 text-sm text-muted-foreground">
                          {address.line1}, {address.line2 ? `${address.line2}, ` : ""}
                          {address.city}, {address.state} {address.postalCode},{" "}
                          {address.country}
                        </p>
                        <p className="mt-1 text-sm text-muted-foreground">
                          {address.phone}
                        </p>
                      </div>
                    </label>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card className="rounded-[1.75rem]">
              <CardContent className="space-y-5 p-6">
                <h2 className="text-2xl font-semibold">Contact and payment</h2>
                <div className="space-y-2">
                  <Label htmlFor="contact-number">Contact number</Label>
                  <Input
                    id="contact-number"
                    value={contactNumber}
                    onChange={(event) => setContactNumber(event.target.value)}
                    placeholder="+91 98765 43210"
                  />
                </div>
                <div className="space-y-3">
                  <Label>Payment method</Label>
                  <div className="grid gap-3 sm:grid-cols-3">
                    {["UPI", "Card", "Cash on Delivery"].map((method) => (
                      <button
                        key={method}
                        type="button"
                        onClick={() => setPaymentMethod(method)}
                        className={`rounded-2xl border px-4 py-3 text-sm font-medium transition ${
                          paymentMethod === method
                            ? "border-rose-500 bg-rose-500/10 text-rose-600 dark:text-rose-300"
                            : "border-neutral-200 hover:border-neutral-300 dark:border-neutral-800 dark:hover:border-neutral-700"
                        }`}
                      >
                        {method}
                      </button>
                    ))}
                  </div>
                </div>
                <p className="text-sm text-muted-foreground">
                  Estimated arrival by{" "}
                  {estimatedArrival.toLocaleDateString("en-IN", {
                    weekday: "short",
                    month: "short",
                    day: "numeric",
                  })}
                  .
                </p>
                {message ? <p className="text-sm text-rose-500">{message}</p> : null}
                <Button
                  className="w-full rounded-full bg-rose-500 text-white hover:bg-rose-600"
                  onClick={handlePlaceOrder}
                >
                  Place order
                </Button>
              </CardContent>
            </Card>
          </div>

          <Card className="h-fit rounded-[1.75rem]">
            <CardContent className="p-6">
              <h2 className="text-2xl font-semibold">Order summary</h2>
              <div className="mt-6 space-y-4">
                {checkoutItems.map(({ product, quantity }) => (
                  <div key={product.id} className="flex items-center gap-3">
                    <img
                      src={product.image}
                      alt={product.title}
                      className="size-16 rounded-2xl object-cover"
                    />
                    <div className="flex-1">
                      <p className="font-medium">{product.title}</p>
                      <p className="text-sm text-muted-foreground">Qty {quantity}</p>
                    </div>
                    <p className="text-sm font-medium">
                      Rs. {(product.price * quantity).toLocaleString("en-IN")}
                    </p>
                  </div>
                ))}
              </div>
              <div className="mt-6 space-y-3 border-t pt-4 text-sm">
                <div className="flex items-center justify-between">
                  <span className="text-muted-foreground">Subtotal</span>
                  <span>Rs. {subtotal.toLocaleString("en-IN")}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-muted-foreground">Shipping</span>
                  <span>{shippingFee === 0 ? "Free" : `Rs. ${shippingFee}`}</span>
                </div>
                <div className="flex items-center justify-between text-base font-semibold">
                  <span>Total</span>
                  <span>Rs. {total.toLocaleString("en-IN")}</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
