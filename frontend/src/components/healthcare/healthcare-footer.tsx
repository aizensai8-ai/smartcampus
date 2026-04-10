import { Link } from "react-router-dom";

export function HealthcareFooter() {
  return (
    <footer className="border-t border-white/10 bg-slate-950/80 py-14">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 px-4">
        <div>
          <p className="text-lg font-semibold tracking-[-0.03em]">D-Kaido Health</p>
          <p className="mt-2 max-w-md text-sm text-muted-foreground">
            A premium hospital appointment portal built for fast discovery, calm
            booking, live status tracking, and staff-grade care coordination.
          </p>
        </div>

        <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
          <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
            <Link to="/providers" className="transition hover:text-foreground">
              Find care
            </Link>
            <Link to="/appointments" className="transition hover:text-foreground">
              Appointments
            </Link>
            <Link to="/announcements" className="transition hover:text-foreground">
              Announcements
            </Link>
            <Link to="/support" className="transition hover:text-foreground">
              Support
            </Link>
          </div>

          <div className="flex flex-wrap gap-3 text-sm">
            <a
              href="mailto:jinkazamaxui@gmail.com"
              className="rounded-full border border-white/10 px-4 py-2 text-muted-foreground transition hover:border-cyan-300 hover:text-foreground"
            >
              Care desk
            </a>
            <a
              href="https://github.com/aizensai8-ai"
              target="_blank"
              rel="noreferrer"
              className="rounded-full border border-white/10 px-4 py-2 text-muted-foreground transition hover:border-cyan-300 hover:text-foreground"
            >
              GitHub
            </a>
            <a
              href="https://www.linkedin.com/in/aizensai8-ai"
              target="_blank"
              rel="noreferrer"
              className="rounded-full border border-white/10 px-4 py-2 text-muted-foreground transition hover:border-cyan-300 hover:text-foreground"
            >
              Portfolio
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
