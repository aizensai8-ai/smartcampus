import { useMemo, useState, type FormEvent } from "react";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useCommerce } from "@/context/commerce-context";

type AddressForm = {
  fullName: string;
  line1: string;
  line2: string;
  city: string;
  state: string;
  postalCode: string;
  country: string;
  phone: string;
};

const emptyForm: AddressForm = {
  fullName: "",
  line1: "",
  line2: "",
  city: "",
  state: "",
  postalCode: "",
  country: "India",
  phone: "",
};

export function AddressesPage() {
  const {
    addresses,
    addAddress,
    deleteAddress,
    session,
    setDefaultAddress,
    updateAddress,
  } = useCommerce();
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState<AddressForm>(emptyForm);
  const [message, setMessage] = useState("");

  const isEditing = useMemo(() => editingId !== null, [editingId]);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    try {
      setMessage("");
      if (isEditing && editingId) {
        const existing = addresses.find((address) => address.id === editingId);
        await updateAddress(editingId, {
          ...form,
          isDefault: existing?.isDefault ?? false,
        });
      } else {
        await addAddress(form);
      }

      setEditingId(null);
      setForm(emptyForm);
    } catch (err) {
      setMessage(err instanceof Error ? err.message : "Unable to save address.");
    }
  };

  return (
    <section className="px-4 py-16 md:py-20">
      <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[1fr_420px]">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-rose-500">
            Saved addresses
          </p>
          <h1 className="mt-3 text-4xl font-bold tracking-tight">
            Manage delivery destinations
          </h1>
          {!session.isAuthenticated ? (
            <p className="mt-3 text-sm text-muted-foreground">
              Log in to save addresses to your account.
            </p>
          ) : null}
          <div className="mt-8 space-y-4">
            {addresses.map((address) => (
              <Card key={address.id} className="rounded-[1.75rem]">
                <CardContent className="flex flex-col gap-5 p-6 md:flex-row md:items-start md:justify-between">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <p className="text-lg font-semibold">{address.fullName}</p>
                      {address.isDefault ? (
                        <span className="rounded-full bg-rose-500/10 px-3 py-1 text-xs font-medium text-rose-600 dark:text-rose-300">
                          Default
                        </span>
                      ) : null}
                    </div>
                    <p className="mt-3 text-sm text-muted-foreground">
                      {address.line1}, {address.line2 ? `${address.line2}, ` : ""}
                      {address.city}, {address.state} {address.postalCode}, {address.country}
                    </p>
                    <p className="mt-1 text-sm text-muted-foreground">{address.phone}</p>
                  </div>
                  <div className="flex flex-wrap gap-3">
                    {!address.isDefault ? (
                      <Button
                        variant="outline"
                        className="rounded-full"
                        onClick={() => void setDefaultAddress(address.id)}
                      >
                        Set default
                      </Button>
                    ) : null}
                    <Button
                      variant="outline"
                      className="rounded-full"
                      onClick={() => {
                        setEditingId(address.id);
                        setForm({
                          fullName: address.fullName,
                          line1: address.line1,
                          line2: address.line2 ?? "",
                          city: address.city,
                          state: address.state,
                          postalCode: address.postalCode,
                          country: address.country,
                          phone: address.phone,
                        });
                      }}
                    >
                      Edit
                    </Button>
                    <Button
                      variant="ghost"
                      className="rounded-full text-muted-foreground hover:text-rose-500"
                      onClick={() => void deleteAddress(address.id)}
                    >
                      Delete
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        <Card className="h-fit rounded-[1.75rem]">
          <CardContent className="p-6">
            <h2 className="text-2xl font-semibold">
              {isEditing ? "Edit address" : "Add address"}
            </h2>
            <form className="mt-6 space-y-4" onSubmit={handleSubmit}>
              {(
                [
                  ["fullName", "Full name"],
                  ["line1", "Address line 1"],
                  ["line2", "Address line 2"],
                  ["city", "City"],
                  ["state", "State"],
                  ["postalCode", "Postal code"],
                  ["country", "Country"],
                  ["phone", "Phone number"],
                ] as Array<[keyof AddressForm, string]>
              ).map(([field, label]) => (
                <div key={field} className="space-y-2">
                  <Label htmlFor={field}>{label}</Label>
                  <Input
                    id={field}
                    value={form[field]}
                    onChange={(event) =>
                      setForm((current) => ({ ...current, [field]: event.target.value }))
                    }
                  />
                </div>
              ))}
              {message ? <p className="text-sm text-rose-500">{message}</p> : null}
              <Button className="w-full rounded-full bg-rose-500 text-white hover:bg-rose-600">
                {isEditing ? "Save changes" : "Add address"}
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
