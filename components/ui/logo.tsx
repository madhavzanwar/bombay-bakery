import Link from "next/link";
import { cn } from "@/lib/utils";

export function Logo({ className }: { className?: string; priority?: boolean; alt?: string; width?: number; height?: number }) {
  return (
    <Link href="/" className={cn("inline-flex items-center gap-3", className)} aria-label="New Bombay Bakery home">
      <span className="grid size-11 place-items-center rounded-full bg-primary text-xs font-black tracking-[0.18em] text-primary-foreground shadow-sm">NBB</span>
      <span className="leading-none">
        <span className="block font-serif text-lg font-bold tracking-tight">New Bombay Bakery</span>
        <span className="mt-1 block text-[0.7rem] font-bold uppercase tracking-[0.22em] text-muted-foreground">Khamgaon</span>
      </span>
    </Link>
  );
}

