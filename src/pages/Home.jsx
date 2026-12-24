import { useRef, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  ArrowLeft,
  Store,
  Boxes,
  Layers,
  ShieldCheck,
  Leaf,
} from "lucide-react";
import { LazyMotion, domAnimation, m, useReducedMotion } from "framer-motion";
import { WhatsAppButton, categoryUrl } from "../components/Common";
import { categories, photo } from "../data/products";
import { About, Orders, ContactSection } from "./Info";

const slides = [
  ["assortment", "Our plate collection"],
  ["green-divided", "Green Khacha Patravali"],
  ["leaf-divided", "2 Color Green Patravali"],
  ["silver-divided", "Silver Khacha"],
  ["leaf-plain", "2 Color Green Plain Patravali"],
];
function Showcase() {
  const [index, setIndex] = useState(0);
  const start = useRef(null);
  const move = (step) =>
    setIndex((i) => (i + step + slides.length) % slides.length);
  const [file, title] = slides[index];
  return (
    <div
      className="showcase"
      role="region"
      aria-label="Product photos"
      aria-roledescription="carousel"
      onTouchStart={(e) => {
        start.current = e.touches[0];
      }}
      onTouchEnd={(e) => {
        const end = e.changedTouches[0],
          origin = start.current;
        if (!origin) return;
        const dx = end.clientX - origin.clientX;
        if (
          Math.abs(dx) > 50 &&
          Math.abs(dx) > Math.abs(end.clientY - origin.clientY)
        )
          move(dx > 0 ? -1 : 1);
      }}
    >
      <img
        key={file}
        fetchPriority="high"
        src={"/images/products/" + file + ".webp"}
        alt={title}
      />
      <div className="galleryNav">
        <button aria-label="Previous photo" onClick={() => move(-1)}>
          <ArrowLeft />
        </button>
        <span aria-live="polite" aria-atomic="true">
          {index + 1} / {slides.length} ? {title}
        </span>
        <button aria-label="Next photo" onClick={() => move(1)}>
          <ArrowRight />
        </button>
      </div>
    </div>
  );
}
function Hero() {
  const reduced = useReducedMotion();
  return (
    <>
      <section className="hero">
        <Showcase />
        <LazyMotion features={domAnimation}>
          <m.div
            className="wrap relative heroCopy"
            initial={reduced ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <div className="label">
              <Leaf size={17} /> Manufacturer • Wholesaler • Retailer
            </div>
            <h1>
              Quality Paperware
              <br />
              for <em>Every Occasion</em>
            </h1>
            <p>
              Nirvighna Paperware is a manufacturer, wholesaler and retailer of
              disposable paper products, offering a wide range of paper plates,
              patravali, bowls, cups and food-serving products for businesses,
              events and everyday needs.
            </p>
            <div className="actions">
              <Link to="/products" className="btn">
                Explore Products <ArrowRight />
              </Link>
              <WhatsAppButton>Enquire on WhatsApp</WhatsAppButton>
            </div>
          </m.div>
        </LazyMotion>
      </section>
      <div className="features">
        <div className="wrap grid grid-cols-2 md:grid-cols-4">
          {[Store, Boxes, Layers, ShieldCheck].map((Icon, i) => (
            <div key={i}>
              <span>
                <Icon />
              </span>
              {
                [
                  "Wholesale & Retail",
                  "Bulk Orders",
                  "Wide Product Range",
                  "Quality Products",
                ][i]
              }
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
export default function Home() {
  return (
    <>
      <Hero />
      <section className="wrap blockPad">
        <div className="flex justify-between items-end mb-7">
          <div>
            <div className="label">Our range</div>
            <h2>Product Categories</h2>
          </div>
          <Link className="more" to="/products">
            View All Products <ArrowRight />
          </Link>
        </div>
        <div className="grid grid-cols-2 gap-4 md:grid-cols-5">
          {categories.map((c, i) => (
            <Link className="card categoryTile" key={c} to={categoryUrl(c)}>
              <img loading="lazy" alt="" src={photo(i)} />
              <strong>
                {c}
                <ArrowRight size={17} />
              </strong>
            </Link>
          ))}
        </div>
        <small>Images are illustrative. Designs and finishes may vary.</small>
      </section>
      <About />
      <Orders />
      <ContactSection />
    </>
  );
}
