import type React from "react";
import type { Metadata } from "next";
import { Cta } from "@/components/Cta";
import { pageText, productKinds, products, site } from "@/data/site";
import { StoreLogo } from "@/components/StoreLogo";
import { StoreGrid } from "@/components/StoreGrid";

export const metadata: Metadata = { title: "Store" };

export default function StorePage() {
  return (
    <>
      <div className="page-top">
        <div className="container">
          <header className="v-head">
            <h1 className="v-head__title" style={{ "--chars": 5 } as React.CSSProperties}><span className="line"><span>Store</span></span><sup className="v-head__count">{products.length}</sup></h1>
            {pageText.storeIntro && <p className="v-head__intro">{pageText.storeIntro}</p>}
          </header>

          {products.length > 0 && <StoreGrid products={products} kinds={productKinds} />}

          {/* The marketplaces, as an index under the products */}
          <section className="wk-section" aria-labelledby="store-also">
            <p className="kicker"><span id="store-also">Also on</span><span>Paid assets and artwork</span></p>
            <ul className="index">
              {site.stores.map((st, i) => (
                <li key={st.id}>
                  <a className="index__row store-row" href={st.href} target="_blank" rel="noopener noreferrer" data-cursor="Visit">
                    <span className="index__n">{String(i + 1).padStart(2, "0")}</span>
                    <span className="index__title store-row__name"><StoreLogo id={st.id} className="store-row__logo" />{st.name}</span>
                    <span className="index__tag">{st.note}</span>
                    <span className="index__year">{st.handle}</span>
                    <span className="index__arrow store-row__arrow" aria-hidden="true">↗</span>
                  </a>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </div>
      <Cta />
    </>
  );
}
