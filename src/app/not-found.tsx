import Link from "next/link";
export default function NotFound() {
  return (
    <main className="content-wrap subpage">
      <span className="mono eyebrow">ERROR 404 // SIGNAL LOST</span>
      <h1>
        Route not
        <br />
        found<span className="accent">.</span>
      </h1>
      <Link className="button button-primary" href="/">
        Return to base <span>↗</span>
      </Link>
    </main>
  );
}
