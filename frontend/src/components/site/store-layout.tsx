import { Outlet } from "react-router-dom";

import { SiteFooter } from "@/components/site/site-footer";
import { Navbar } from "@/components/ui/navbar";

export function StoreLayout() {
  return (
    <div className="min-h-screen bg-white text-foreground dark:bg-black">
      <Navbar />
      <main>
        <Outlet />
      </main>
      <SiteFooter />
    </div>
  );
}
