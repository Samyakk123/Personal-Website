import React, { useEffect, useState } from "react";
import { profile } from "../data";

const links = [
  ["about", "About"],
  ["experience", "Experience"],
  ["projects", "Projects"],
  ["contact", "Contact"],
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={"nav" + (scrolled ? " nav--scrolled" : "")}>
      <div className="container nav__inner">
        <a className="nav__brand" href="#top" aria-label="Back to top">
          {profile.first}<span> {profile.last}</span>
        </a>
        <nav aria-label="Primary">
          <ul className="nav__links">
            {links.map(([id, label]) => (
              <li key={id}><a href={`#${id}`}>{label}</a></li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
