"use client";

import Link from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Minus, Plus, ShoppingBag, Trash2 } from "lucide-react";
import { SITE } from "@/config/site";
import { formatPrice } from "@/data/menu";
import { useOrderStore } from "@/stores/order-store";

const schema = z.object({ name: z.string().min(2, "Enter your name"), phone: z.string().min(10, "Enter a valid phone number"), fulfilment: z.enum(["Pickup", "Delivery"]), dateTime: z.string().min(1, "Select a preferred date and time"), cakeMessage: z.string().max(80).optional() });
type CheckoutData = z.infer<typeof schema>;

export function OrderCheckout() {
  const { items, increment, decrement, remove } = useOrderStore();
  const { register, handleSubmit, formState: { errors } } = useForm<CheckoutData>({ resolver: zodResolver(schema), defaultValues: { fulfilment: "Pickup" } });
  const knownTotal = items.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0);
  const hasOnRequest = items.some((item) => !item.unitPrice);
  const onSubmit = (values: CheckoutData) => {
    const lines = items.map((item, index) => `${index + 1}. ${item.name} — ${item.variant} × ${item.quantity}${item.unitPrice ? ` = ${formatPrice(item.unitPrice * item.quantity)}` : " — price on request"}`);
    const message = [`Hello ${SITE.name}, I’d like to place an order.`, "", ...lines, "", `Known total: ${formatPrice(knownTotal)}${hasOnRequest ? " + items priced on request" : ""}`, `Name: ${values.name}`, `Phone: ${values.phone}`, `Pickup/Delivery: ${values.fulfilment}`, `Preferred date/time: ${values.dateTime}`, values.cakeMessage ? `Cake message: ${values.cakeMessage}` : "", "Please confirm availability, final price and fulfilment details."].filter(Boolean).join("\n");
    window.open(`https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(message)}`, "_blank", "noopener,noreferrer");
  };
  const field = "h-12 w-full rounded-xl border border-border bg-background px-4 text-sm outline-none focus:border-primary";
  if (!items.length) return <div className="paper-card mx-auto max-w-xl p-12 text-center"><ShoppingBag className="mx-auto size-10 text-primary" /><h2 className="mt-5 font-serif text-2xl font-bold">Your order is empty</h2><p className="mt-3 text-sm text-muted-foreground">Add cakes, breads or bakery favourites from the menu.</p><Link href="/menu" className="mt-7 inline-flex h-11 items-center rounded-xl bg-primary px-6 text-sm font-black text-primary-foreground">Browse menu</Link></div>;
  return <div className="grid gap-8 lg:grid-cols-[1.15fr_0.85fr]"><div className="space-y-3">{items.map((item) => <article key={item.id} className="paper-card flex flex-col gap-5 p-5 sm:flex-row sm:items-center"><div className="min-w-0 flex-1"><h2 className="font-serif text-lg font-bold">{item.name}</h2><p className="mt-1 text-sm text-muted-foreground">{item.variant} · {item.unitPrice ? formatPrice(item.unitPrice) : "Price on request"}</p></div><div className="flex items-center justify-between gap-4"><div className="flex items-center rounded-xl border border-border"><button aria-label={`Decrease ${item.name}`} onClick={() => decrement(item.id)} className="grid size-10 place-items-center"><Minus className="size-4" /></button><span className="w-8 text-center text-sm font-black">{item.quantity}</span><button aria-label={`Increase ${item.name}`} onClick={() => increment(item.id)} className="grid size-10 place-items-center"><Plus className="size-4" /></button></div><button aria-label={`Remove ${item.name}`} onClick={() => remove(item.id)} className="grid size-10 place-items-center rounded-xl text-destructive hover:bg-destructive/10"><Trash2 className="size-4" /></button></div></article>)}</div><aside className="paper-card h-fit p-6 lg:sticky lg:top-28"><h2 className="font-serif text-2xl font-bold">Order details</h2><div className="mt-5 flex justify-between border-b border-border pb-5"><span className="text-sm text-muted-foreground">Known total</span><strong>{formatPrice(knownTotal)}</strong></div>{hasOnRequest && <p className="mt-3 text-xs leading-5 text-muted-foreground">Final total also includes items priced on request.</p>}<form onSubmit={handleSubmit(onSubmit)} className="mt-6 grid gap-3" noValidate><div><input aria-label="Customer name" placeholder="Your name" className={field} {...register("name")} />{errors.name && <p className="mt-1 text-xs text-destructive">{errors.name.message}</p>}</div><div><input aria-label="Customer phone" placeholder="Your phone number" className={field} {...register("phone")} />{errors.phone && <p className="mt-1 text-xs text-destructive">{errors.phone.message}</p>}</div><select aria-label="Pickup or delivery" className={field} {...register("fulfilment")}><option>Pickup</option><option>Delivery</option></select><div><input aria-label="Preferred date and time" type="datetime-local" className={field} {...register("dateTime")} />{errors.dateTime && <p className="mt-1 text-xs text-destructive">{errors.dateTime.message}</p>}</div><input aria-label="Cake message" placeholder="Cake message (optional)" className={field} {...register("cakeMessage")} /><button className="mt-2 h-12 rounded-xl bg-primary px-5 text-sm font-black text-primary-foreground">Continue on WhatsApp</button><p className="text-xs leading-5 text-muted-foreground">This creates a message for confirmation. No payment is collected on this website.</p></form></aside></div>;
}
