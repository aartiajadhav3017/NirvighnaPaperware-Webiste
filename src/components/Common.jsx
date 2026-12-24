import { Link, NavLink, useLocation } from "react-router-dom";
import { useState, useEffect } from "react";
import { ArrowUp, ArrowUpRight, Menu, X, Phone, MapPin } from "lucide-react";
import mark from "../assets/mark.svg";
import { business as b, directions } from "../data/business";
import { categories } from "../data/products";
import { phone, whatsapp } from "../utils/links";

const links = {
  "/": "Home",
  "/about": "About Us",
  "/products": "Products",
  "/orders": "Wholesale & Retail",
  "/contact": "Contact Us",
};
export const categoryUrl = (c) => "/products?category=" + encodeURIComponent(c);
function Logo() {
  return (
    <Link className="logo" to="/">
      <img src={mark} alt="" width="50" />
      <span>
        Nirvighna<small>Paperware</small>
      </span>
    </Link>
  );
}
export function WhatsAppButton({
  children,
  message,
  className = "btn outlineBtn",
}) {
  return (
    <a
      aria-label={children ? undefined : "Enquire on WhatsApp"}
      className={className}
      href={whatsapp(message)}
      target="_blank"
      rel="noopener noreferrer"
    >
      <svg
        width="22"
        height="22"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        aria-hidden="true"
      >
        <path d="M3.5 17A10 10 0 1 1 7 20.7L2 22Z" />
        <path
          fill="currentColor"
          stroke="none"
          d="M7 7q2-2 2.6 0l1 2q.2.6-1 1.8 1 2.3 3.9 3.5l1.3-1.5 3 1.5q.3 3-3.2 3Q8 15.8 6.5 9Z"
        />
      </svg>
      {children}
    </a>
  );
}
export function Header() {
  const [open, set] = useState(false);
  const location = useLocation();
  useEffect(() => {
    set(false);
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [location]);
  return (
    <>
      <div className="bar">
        <div className="wrap flex justify-between">
          <span>
            <MapPin />
            Karjat, Raigad, Maharashtra
          </span>
          <a href={phone(b.phones[0])}>
            <Phone />
            {b.phones[0]}
          </a>
        </div>
      </div>
      <header onKeyDown={(e) => e.key === "Escape" && set(false)}>
        <div className="wrap flex items-center justify-between">
          <Logo />
          <nav className={open ? "open" : ""}>
            {Object.entries(links).map(([to, label]) => (
              <NavLink key={to} to={to}>
                {label}
              </NavLink>
            ))}
          </nav>
          <Link className="btn" to="/quote">
            Get a Quote <ArrowUpRight />
          </Link>
          <button
            className="menu"
            aria-label="Toggle navigation"
            aria-expanded={open}
            onClick={() => set(!open)}
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </header>
    </>
  );
}
export function Phones() {
  return b.phones.map((n) => (
    <a key={n} className="flex gap-2 items-center" href={phone(n)}>
      <Phone size={16} />
      {n}
    </a>
  ));
}
export function Footer() {
  const [up, set] = useState(false);
  useEffect(() => {
    const check = () => set(scrollY > 450);
    window.addEventListener("scroll", check);
    return () => window.removeEventListener("scroll", check);
  }, []);
  return (
    <>
      <footer>
        <div className="wrap grid gap-8 md:grid-cols-4">
          <div>
            <Logo />
            Your Trusted Partner for Wholesale & Retail Paper Products.
          </div>
          <div>
            <strong>Quick Links</strong>
            {Object.entries(links).map(([to, label]) => (
              <Link key={to} to={to}>
                {label}
              </Link>
            ))}
            <Link to="/quote">Get a Quote</Link>
          </div>
          <div>
            <strong>Products</strong>
            {categories.map((c) => (
              <Link key={c} to={categoryUrl(c)}>
                {c}
              </Link>
            ))}
          </div>
          <div>
            <strong>{b.person}</strong>
            {b.address}
            <Phones />
            <a href={whatsapp()}>WhatsApp</a>
            <a href={directions}>Get Directions</a>
          </div>
        </div>
        <div className="wrap border-t mt-10 pt-5 text-sm">
          © {new Date().getFullYear()} {b.name}. All Rights Reserved.
        </div>
      </footer>
      {up && (
        <button
          className="topBtn"
          aria-label="Back to top"
          onClick={() => window.scrollTo(0, 0)}
        >
          <ArrowUp />
        </button>
      )}
      <WhatsAppButton className="floatWA" />
      <div className="mobile">
        <a href={phone(b.phones[0])}>
          <Phone />
          Call
        </a>
        <WhatsAppButton className="bg-green-700">WhatsApp</WhatsAppButton>
      </div>
    </>
  );
}
