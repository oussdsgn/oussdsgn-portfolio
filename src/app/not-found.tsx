import Link from "next/link";
import { Arrow } from "@/components/Logo";
import { pageText } from "@/data/site";

export default function NotFound() {
  return (
    <section className="not-found">
      <div className="container">
        <h1 className="not-found__code">404</h1>
        <p className="not-found__text">{pageText.notFound}</p>
        <div className="not-found__links">
          <Link className="link-line" href="/">Home</Link>
          <Link className="link-line" href="/projects">Work <Arrow /></Link>
        </div>
      </div>
    </section>
  );
}
