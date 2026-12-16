import type { Metadata } from "next";
import Link from "next/link";
import { Arrow } from "@/components/Logo";
import { notFound } from "next/navigation";
import { Reveal } from "@/components/Reveal";
import { Cta } from "@/components/Cta";
import { ProductGallery } from "@/components/ProductGallery";
import { ProductCard, appNames, productKindLine } from "@/components/ProductCard";
import { ShareLinks } from "@/components/ShareLinks";
import { getProduct, products } from "@/data/site";

const SITE = "https://oussdsgn.vercel.app";

type Params = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const p = getProduct((await params).slug);
  if (!p) return {};
  const description = p.description?.split("\n")[0];
  return { title: p.shortName, description, openGraph: { title: p.name, description, images: [p.image.src] } };
}

export default async function ProductPage({ params }: Params) {
  const p = getProduct((await params).slug);
  if (!p) notFound();
  const others = products.filter((x) => x.slug !== p.slug).slice(0, 3);
  const free = p.price === undefined;

  return (
    <>
      <div className="page-top product-page">
        <div className="container">
          <Link className="cs-back" href="/store"><Arrow className="cs-back__arrow" /> Store</Link>
          <div className="pp">
            <ProductGallery pics={[p.image, ...p.images]} name={p.name} />
            <div className="pp-info">
              <p className="pcard__kind">{productKindLine(p)}</p>
              <h1 className="pp-title">{p.name}</h1>
              <span className="pcard__price pp-price">{free ? "Free" : `$${p.price}`}</span>
              {p.description && <p className="pp-text">{p.description}</p>}
              <dl className="pp-specs">
                <div><dt>Type</dt><dd>{p.kind}</dd></div>
                {p.files && <div><dt>Files</dt><dd>{p.files}</dd></div>}
                {p.app && <div><dt>For</dt><dd>{appNames[p.app] ?? p.app}</dd></div>}
                <div><dt>Price</dt><dd>{free ? "Free" : `$${p.price}`}</dd></div>
              </dl>
              {p.href && (
                <a className="btn pp-btn" href={p.href} target="_blank" rel="noopener noreferrer">{p.button}</a>
              )}
              <p className="pp-share"><span>Share</span><ShareLinks url={`${SITE}/store/${p.slug}`} title={p.name} /></p>
            </div>
          </div>

          {others.length > 0 && (
            <section className="pp-more" aria-labelledby="pp-more-title">
              <p className="store__also-label"><span id="pp-more-title">More from the store</span><span>{others.length}</span></p>
              <div className="pgrid">
                {others.map((o, i) => (
                  <Reveal key={o.slug} delay={i * 80}><ProductCard p={o} compact /></Reveal>
                ))}
              </div>
            </section>
          )}
        </div>
      </div>
      <Cta />
    </>
  );
}
