import { ShareInstagram } from "./ShareInstagram";

const ext = { target: "_blank", rel: "noopener noreferrer" } as const;

/** Facebook, X and Instagram share buttons for a page on the site. */
export function ShareLinks({ url, title }: { url: string; title: string }) {
  const u = encodeURIComponent(url);
  return (
    <span className="ja-share">
      <a href={`https://www.facebook.com/sharer/sharer.php?u=${u}`} {...ext} aria-label="Share on Facebook">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path fillRule="evenodd" d="M4 2h16a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2h-4.5v-7.2h2.4l.4-2.8h-2.8v-1.8c0-.8.2-1.4 1.4-1.4h1.5V6.3c-.3 0-1.1-.1-2.2-.1-2.2 0-3.6 1.3-3.6 3.7V12H10.2v2.8h2.4V22H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2z" /></svg>
      </a>
      <a href={`https://x.com/intent/post?url=${u}&text=${encodeURIComponent(title)}`} {...ext} aria-label="Share on X">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M18.9 1.15h3.68l-8.04 9.19L24 22.85h-7.4l-5.8-7.58-6.63 7.58H.48l8.6-9.83L0 1.15h7.59l5.24 6.93 6.07-6.93zm-1.3 19.5h2.04L6.49 3.24H4.3L17.6 20.65z" /></svg>
      </a>
      <ShareInstagram url={url} title={title} />
    </span>
  );
}
