import { nav } from "@/content/site";
import { Brand } from "./Brand";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap site-footer__inner">
        <div className="site-footer__brand">
          <Brand />
          <p className="body">Drishti 1.0 · A product of Roboway Technologies</p>
        </div>
        <nav aria-label="Footer">
          {nav.map((n) => (
            <a key={n.href} href={n.href}>{n.label}</a>
          ))}
          <a href="#coming-soon">Coming soon</a>
          <a href="#demo">Book a live demo</a>
        </nav>
        <p className="site-footer__legal label">© 2026 Roboway Technologies</p>
      </div>
    </footer>
  );
}
