import { Leaf } from "lucide-react";

export default function Loading() {
  return (
    <div className="flex h-[100svh] min-h-[480px] w-full items-center justify-center bg-[var(--color-background)]">
      <Leaf className="h-8 w-8 animate-[float_2s_ease-in-out_infinite] text-[var(--color-primary)]" />
    </div>
  );
}
