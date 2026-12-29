import type { ReactNode } from "react";
import { CosmicBackdrop } from "@/components/atmosphere/CosmicBackdrop";
import type { RatyZone } from "@/types/ratyverse";

export function ZoneShell({
  zone,
  children,
}: {
  zone: RatyZone;
  children: ReactNode;
}) {
  return (
    <div data-zone={zone} className="relative min-h-[calc(100vh-var(--nav-height))]">
      <CosmicBackdrop zone={zone} />
      {children}
    </div>
  );
}
