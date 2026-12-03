import type { Metadata } from "next";
import Link from "next/link";
export const metadata: Metadata = { title: "Policies" };
const policies = [{slug:"privacy",title:"Privacy"},{slug:"terms",title:"Terms of use"},{slug:"refund-cancellation",title:"Refund & cancellation"}];
export default function LegalIndex() { return <main className="section-pad container"><p className="eyebrow">The essentials</p><h1 className="mt-4 display-title">Policies</h1><div className="mt-10 grid gap-4 sm:grid-cols-3">{policies.map((policy) => <Link key={policy.slug} href={`/legals/${policy.slug}`} className="paper-card p-6 font-serif text-xl font-bold hover:text-primary">{policy.title}</Link>)}</div></main>; }

