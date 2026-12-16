"use client";

import Image, { type StaticImageData } from "next/image";
import { useState } from "react";

/** The product page's pictures: one large, with thumbnails to switch between them. */
export function ProductGallery({ pics, name }: { pics: StaticImageData[]; name: string }) {
  const [i, setI] = useState(0);
  const many = pics.length > 1;
  const go = (d: 1 | -1) => setI((x) => (x + d + pics.length) % pics.length);
  return (
    <div className="pp-gallery">
      <div className="pp-stage" style={{ aspectRatio: `${pics[0].width} / ${pics[0].height}` }}>
        <Image key={i} src={pics[i]} alt={`${name}, picture ${i + 1} of ${pics.length}`} placeholder="blur" priority={i === 0} quality={90} sizes="(max-width: 760px) 100vw, 60vw" />
        {many && (
          <>
            <button className="round-btn pp-nav pp-nav--prev" onClick={() => go(-1)} aria-label="Previous picture">←</button>
            <button className="round-btn pp-nav pp-nav--next" onClick={() => go(1)} aria-label="Next picture">→</button>
          </>
        )}
      </div>
      {many && (
        <div className="pp-thumbs">
          {pics.map((p, n) => (
            <button key={n} className="pp-thumb" aria-pressed={n === i} aria-label={`Picture ${n + 1}`} onClick={() => setI(n)}>
              <Image src={p} alt="" sizes="96px" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
