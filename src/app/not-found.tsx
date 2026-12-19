import Link from "next/link";
import { Reveal } from "@/components/motion/Reveal";
export default function NotFound() {
  return (
    <main className="content-wrap subpage">
      <Reveal>
        <span className="mono eyebrow">ERROR 404 // SIGNAL LOST</span>
        <h1>
          Route not
          <br />
          found<span className="accent">.</span>
        </h1>
        <Link className="button button-primary" href="/">
          Return to base <span>↗</span>
        </Link>
      </Reveal>
    </main>
  );
}
