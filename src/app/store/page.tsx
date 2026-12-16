import type { Metadata } from "next";
import { Reveal } from "@/components/Reveal";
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
          <div className="page-head">
            <h1 className="page-title"><span className="line"><span>Store</span></span></h1>
          </div>
          <Reveal as="p" className="store__intro">
            {pageText.storeIntro}
          </Reveal>

          {products.length > 0 && <StoreGrid products={products} kinds={productKinds} />}

          {/* The marketplaces, as a compact row under the products */}
          <div className="store__also">
            <p className="store__also-label"><span>Also on</span><span>Paid assets &amp; artwork</span></p>
            <div className="store__links">
              {site.stores.map((st, i) => (
                <Reveal key={st.id} delay={i * 90}>
                  <a className={`store-link store-link--${st.id}`} href={st.href} target="_blank" rel="noopener noreferrer" data-cursor="Visit">
                    <StoreLogo id={st.id} className="store-link__logo" />
                    <span className="store-link__text">
                      <span className="store-link__name">{st.name}</span>
                      <span className="store-link__note">{st.note}</span>
                    </span>
                    <span className="store-link__arrow" aria-hidden="true">↗</span>
                  </a>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
      <Cta />
    </>
  );
}
