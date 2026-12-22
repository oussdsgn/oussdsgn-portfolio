"use client";

import { useState } from "react";
import { Reveal } from "./Reveal";
import { ProductCard } from "./ProductCard";
import type { Product } from "@/data/site";

const ALL = "All";

/** Product cards with type filters (All / Fonts / Scripts …). */
export function StoreGrid({ products, kinds }: { products: Product[]; kinds: string[] }) {
  const [active, setActive] = useState(ALL);
  const shown = active === ALL ? products : products.filter((p) => p.kind === active);
  return (
    <>
      {kinds.length > 1 && (
        <div className="tabs" role="group" aria-label="Filter products">
          {[ALL, ...kinds].map((k) => (
            <button key={k} className="tab" aria-pressed={active === k} onClick={() => setActive(k)}>
              {k}<sup>{k === ALL ? products.length : products.filter((p) => p.kind === k).length}</sup>
            </button>
          ))}
        </div>
      )}
      <div className="pgrid" key={active}>
        {shown.map((p, i) => (
          i < 3 ? (
            <div key={p.slug}><ProductCard p={p} priority /></div>
          ) : (
            <Reveal key={p.slug} delay={(i % 3) * 80}>
              <ProductCard p={p} />
            </Reveal>
          )
        ))}
      </div>
    </>
  );
}
