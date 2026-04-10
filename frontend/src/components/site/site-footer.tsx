import { Link } from "react-router-dom";

export function SiteFooter() {
  return (
    <footer className="border-t border-neutral-200 bg-background py-14 dark:border-neutral-800">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 px-4">
        <div>
          <p className="text-lg font-semibold tracking-[-0.03em]">D-Kaido</p>
          <p className="mt-2 max-w-md text-sm text-muted-foreground">
            Premium shopping, cinematic presentation, and a storefront designed
            to feel trustworthy from first click to final order update.
          </p>
        </div>

        <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
          <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
            <Link to="/products" className="transition hover:text-foreground">
              Shop
            </Link>
            <Link to="/orders" className="transition hover:text-foreground">
              Orders
            </Link>
            <Link to="/account/addresses" className="transition hover:text-foreground">
              Addresses
            </Link>
            <Link to="/contact" className="transition hover:text-foreground">
              Contact
            </Link>
          </div>

          <div className="flex flex-wrap gap-3 text-sm">
            <a
              href="mailto:jinkazamaxui@gmail.com"
              className="rounded-full border border-neutral-200 px-4 py-2 text-muted-foreground transition hover:border-rose-400 hover:text-foreground dark:border-neutral-800"
            >
              Gmail
            </a>
            <a
              href="https://github.com/aizensai8-ai"
              target="_blank"
              rel="noreferrer"
              className="rounded-full border border-neutral-200 px-4 py-2 text-muted-foreground transition hover:border-rose-400 hover:text-foreground dark:border-neutral-800"
            >
              GitHub
            </a>
            <a
              href="https://www.linkedin.com/in/aizensai8-ai"
              target="_blank"
              rel="noreferrer"
              className="rounded-full border border-neutral-200 px-4 py-2 text-muted-foreground transition hover:border-rose-400 hover:text-foreground dark:border-neutral-800"
            >
              Portfolio
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
