import { CakeSlice, Cookie, Croissant, Sandwich } from "lucide-react";
import { cn } from "@/lib/utils";

const icons = [CakeSlice, Cookie, Croissant, Sandwich];

export function ProductArt({ name, category, className }: { name: string; category: string; className?: string }) {
  const index = [...name].reduce((sum, char) => sum + char.charCodeAt(0), 0) % icons.length;
  const Icon = icons[index];
  return (
    <div className={cn("relative grid aspect-[4/3] place-items-center overflow-hidden bg-[radial-gradient(circle_at_30%_25%,#fff7dc_0,#f0d7a4_45%,#c98355_100%)]", className)} role="img" aria-label={`Illustrated placeholder for ${name}`}>
      <div className="absolute -right-12 -top-12 size-36 rounded-full border border-white/40" />
      <div className="absolute -bottom-16 -left-12 size-44 rounded-full bg-maroon/10" />
      <Icon className="size-20 text-maroon/75 drop-shadow-sm" strokeWidth={1.25} />
      <span className="absolute bottom-4 rounded-full bg-card/85 px-3 py-1 text-[0.65rem] font-black uppercase tracking-[0.18em] text-maroon backdrop-blur">{category}</span>
    </div>
  );
}

