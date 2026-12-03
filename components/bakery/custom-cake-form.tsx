"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { MessageCircle } from "lucide-react";
import { SITE } from "@/config/site";

const schema = z.object({
  name: z.string().min(2, "Please enter your name"),
  flavour: z.string().min(2, "Choose a flavour"),
  weight: z.string().min(1, "Choose a size"),
  date: z.string().min(1, "Choose a date"),
  cakeMessage: z.string().max(80).optional(),
  reference: z.string().url("Enter a valid link").or(z.literal("")).optional(),
});
type FormData = z.infer<typeof schema>;

export function CustomCakeForm() {
  const { register, handleSubmit, formState: { errors } } = useForm<FormData>({ resolver: zodResolver(schema) });
  const onSubmit = (values: FormData) => {
    const message = [`Hello ${SITE.name}, I’d like a custom cake.`, `Name: ${values.name}`, `Flavour: ${values.flavour}`, `Weight: ${values.weight}`, `Required date: ${values.date}`, values.cakeMessage ? `Message on cake: ${values.cakeMessage}` : "", values.reference ? `Reference: ${values.reference}` : "", "Please confirm availability and price."].filter(Boolean).join("\n");
    window.open(`https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(message)}`, "_blank", "noopener,noreferrer");
  };
  const field = "h-12 w-full rounded-xl border border-border bg-background px-4 text-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/15";
  return (
    <form onSubmit={handleSubmit(onSubmit)} className="grid gap-4 sm:grid-cols-2" noValidate>
      <div><input aria-label="Your name" placeholder="Your name" className={field} {...register("name")} />{errors.name && <p className="mt-1 text-xs text-destructive">{errors.name.message}</p>}</div>
      <div><input aria-label="Cake flavour" placeholder="Flavour (e.g. chocolate)" className={field} {...register("flavour")} />{errors.flavour && <p className="mt-1 text-xs text-destructive">{errors.flavour.message}</p>}</div>
      <div><select aria-label="Cake weight" className={field} defaultValue="" {...register("weight")}><option value="" disabled>Choose weight</option><option>500 g</option><option>1 kg</option><option>2 kg</option><option>Custom size</option></select>{errors.weight && <p className="mt-1 text-xs text-destructive">{errors.weight.message}</p>}</div>
      <div><input aria-label="Required date" type="date" className={field} {...register("date")} />{errors.date && <p className="mt-1 text-xs text-destructive">{errors.date.message}</p>}</div>
      <input aria-label="Message on cake" placeholder="Message on cake (optional)" className={field} {...register("cakeMessage")} />
      <div><input aria-label="Reference image link" placeholder="Reference image link (optional)" className={field} {...register("reference")} />{errors.reference && <p className="mt-1 text-xs text-destructive">{errors.reference.message}</p>}</div>
      <button className="inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-gold px-5 text-sm font-black text-maroon sm:col-span-2"><MessageCircle className="size-4" />Send cake enquiry on WhatsApp</button>
      {!SITE.whatsappVerified && <p className="text-xs leading-5 text-cream/65 sm:col-span-2">WhatsApp availability is not independently confirmed. If it does not open, call {SITE.phoneDisplay}.</p>}
    </form>
  );
}
