import type { Metadata } from "next";
import { OrderCheckout } from "@/components/bakery/order-checkout";
export const metadata: Metadata = { title: "Your order", description: "Review your bakery order and send it to New Bombay Bakery for confirmation." };
export default function CartPage() { return <main className="section-pad container"><div className="mb-10 max-w-2xl"><p className="eyebrow">Almost there</p><h1 className="mt-4 display-title">Your bakery order</h1><p className="mt-4 text-muted-foreground">Review quantities, add your details and send the order for confirmation.</p></div><OrderCheckout /></main>; }
