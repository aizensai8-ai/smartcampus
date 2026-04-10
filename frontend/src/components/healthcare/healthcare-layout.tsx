import { Outlet } from "react-router-dom";

import { HealthcareFooter } from "@/components/healthcare/healthcare-footer";
import { HealthcareNavbar } from "@/components/healthcare/healthcare-navbar";

export function HealthcareLayout() {
  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top,_rgba(14,165,233,0.08),_transparent_26%),linear-gradient(to_bottom,_#020617,_#0f172a_18%,_#020617_100%)] text-white">
      <HealthcareNavbar />
      <main>
        <Outlet />
      </main>
      <HealthcareFooter />
    </div>
  );
}
