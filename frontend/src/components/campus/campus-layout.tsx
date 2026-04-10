import { Outlet } from "react-router-dom";

import { CampusFooter } from "@/components/campus/campus-footer";
import { CampusNavbar } from "@/components/campus/campus-navbar";

export function CampusLayout() {
  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top,_rgba(14,165,233,0.08),_transparent_26%),radial-gradient(circle_at_70%_12%,rgba(16,185,129,0.08),_transparent_24%),linear-gradient(to_bottom,_#020617,_#08111f_24%,_#020617_100%)] text-white">
      <CampusNavbar />
      <main>
        <Outlet />
      </main>
      <CampusFooter />
    </div>
  );
}
