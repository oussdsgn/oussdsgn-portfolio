import Image from "next/image";
import Link from "next/link";
import type { Product } from "@/data/site";

/** "Fonts / TTF, OTF, WOFF" */
export const productKindLine = (p: Product) => (p.files ? `${p.kind} / ${p.files}` : p.kind);

/** A product on the Store page: the whole cover, its type, name and the start of its description. */
export function ProductCard({ p, compact = false, priority = false }: { p: Product; compact?: boolean; priority?: boolean }) {
  return (
    <Link className="pcard" href={`/store/${p.slug}`} data-cursor="View">
      <span className="pcard__media">
        <Image src={p.image} alt="" placeholder="blur" priority={priority} sizes="(max-width: 760px) 100vw, 30vw" />
        <span className="pcard__tags">
          <span className="pcard__price">{p.price === undefined ? "Free" : `$${p.price}`}</span>
          {p.app && <span className="pcard__app" title={`For ${appNames[p.app] ?? p.app}`}>{p.app}</span>}
        </span>
      </span>
      <span className="pcard__kind">{productKindLine(p)}</span>
      <span className="pcard__name">{p.shortName}</span>
      {!compact && p.description && <span className="pcard__desc">{p.description}</span>}
      {!compact && <span className="pcard__more">{p.price === undefined ? "Download free" : "Get it"} <span aria-hidden="true">→</span></span>}
    </Link>
  );
}

export const appNames: Record<string, string> = {
  Ai: "Adobe Illustrator",
  Ps: "Adobe Photoshop",
  Ae: "Adobe After Effects",
  Id: "Adobe InDesign",
  Fg: "Figma",
};
