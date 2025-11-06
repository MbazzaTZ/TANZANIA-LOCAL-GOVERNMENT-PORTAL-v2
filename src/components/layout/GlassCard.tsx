import { ReactNode } from "react";

export default function GlassCard({ children }: { children: ReactNode }) {
  return (
    <div className="glass p-8 md:p-10 max-w-xl shadow-lg">{children}</div>
  );
}
