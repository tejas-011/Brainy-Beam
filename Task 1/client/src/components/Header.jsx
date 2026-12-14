import { useState } from "react";
import { ArrowUpRight, LockKeyhole, Menu, X } from "lucide-react";

const links = [
  ["Our bakes", "#bakes"],
  ["Our story", "#story"],
  ["Kind words", "#reviews"],
];

export default function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="site-header">
      <a className="brand" href="/" aria-label="Three Whisk Bakery home">
        <span className="brand-mark">3<span>W</span></span>
        <span className="brand-name">three whisk<small>BAKERY · EST. 2018</small></span>
      </a>
      <button className="menu-toggle" onClick={() => setOpen(!open)} aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open}>
        {open ? <X size={21} /> : <Menu size={21} />}
      </button>
      <nav className={open ? "main-nav is-open" : "main-nav"} aria-label="Main navigation">
        {links.map(([label, href]) => <a key={href} href={href} onClick={() => setOpen(false)}>{label}</a>)}
        <a className="nav-cta" href="#bakes" onClick={() => setOpen(false)}>Order a little joy <ArrowUpRight size={16} /></a>
        <a className="nav-admin" href="/admin/login" onClick={() => setOpen(false)}><LockKeyhole size={14} aria-hidden="true" /> Admin login</a>
      </nav>
    </header>
  );
}
