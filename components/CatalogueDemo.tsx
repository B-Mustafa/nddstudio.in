"use client";

import { useState } from "react";

// Illustrative specifications only. No messages or enquiries leave this demo.
export default function CatalogueDemo() {
  const [size, setSize] = useState("M8");
  const [quantity, setQuantity] = useState("500");
  const input = "w-full bg-primary text-fg rounded-lg border border-theme min-h-12 px-3 mt-2 text-base";
  return (
    <section className="grid lg:grid-cols-2 items-center gap-8 lg:gap-20 border-t border-theme py-14" aria-labelledby="sample-title">
      <div>
        <p className="text-xs uppercase tracking-widest text-[var(--orange-light)] mb-4">Interactive example</p>
        <h2 id="sample-title" className="font-syne font-bold text-2xl sm:text-3xl tracking-tight text-balance">What reaches your sales team?</h2>
        <p className="mt-5 text-fg-sec leading-7">A photo of a washer rarely tells a supplier enough to quote. In a WooCommerce catalogue, a buyer can choose the size and quantity on the product page. The enquiry carries those details into WhatsApp or email.</p>
        <p className="mt-4 text-fg-sec leading-7">Try changing the order here. For a bathroom fitting, we could ask for the finish and model instead.</p>
      </div>
      <div className="rounded-2xl bg-secondary border border-theme p-5 sm:p-8">
        <div className="flex items-center justify-between gap-4">
          <h3 className="font-syne font-bold text-lg leading-snug">Stainless steel flat washer</h3>
          <span aria-hidden="true" className="block h-12 w-12 shrink-0 rounded-full border-[13px] border-orange -skew-x-12 scale-y-75" />
        </div>
        <div className="grid grid-cols-2 gap-4 mt-5">
          <label className="text-fg-sec text-sm">Size
            <select className={input} value={size} onChange={e => setSize(e.target.value)}>
              {["M6", "M8", "M10", "M12"].map(s => <option key={s}>{s}</option>)}
            </select>
          </label>
          <label className="text-fg-sec text-sm">Quantity
            <select className={input} value={quantity} onChange={e => setQuantity(e.target.value)}>
              {["100", "250", "500", "1000"].map(n => <option key={n}>{n}</option>)}
            </select>
          </label>
        </div>
        <div className="mt-6 pt-5 border-t border-theme">
          <p className="text-xs uppercase tracking-widest text-fg-sec mb-2">Buyer’s message</p>
          <output className="block leading-7" aria-live="polite">Please quote for <strong>{quantity} × {size}</strong> stainless steel flat washers. What’s the earliest delivery date?</output>
          <p className="mt-3 text-xs text-fg-muted">Sample product only. This preview sends no messages.</p>
        </div>
      </div>
    </section>
  );
}
