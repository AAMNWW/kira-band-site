import Image from "next/image";
import ThemeToggle from "./ThemeToggle";

const LINKS = [
  ["#record", "Record"],
  ["#intelligence", "Intelligence"],
  ["#health", "Health"],
  ["#design", "Design"],
  ["#battery", "Battery"],
  ["#specs", "Specs"],
];

export default function Nav() {
  return (
    <header className="nav">
      <div className="wrap">
        <a className="brand" href="#top" aria-label="Kira ai — Kira Band home">
          <Image className="logo-l" src="/img/logo-blue.png" alt="Kira ai" width={640} height={263} sizes="49px" />
          <Image className="logo-d" src="/img/logo-white.png" alt="Kira ai" width={640} height={263} sizes="49px" />
          <span className="sep" aria-hidden="true" />
          <span>Band</span>
        </a>
        <nav className="nav-links" aria-label="Sections">
          {LINKS.map(([href, label]) => (
            <a key={href} href={href}>
              {label}
            </a>
          ))}
        </nav>
        <div className="nav-right">
          <ThemeToggle />
          <a className="btn btn-primary btn-sm" href="#notify">
            Notify me
          </a>
        </div>
      </div>
    </header>
  );
}
