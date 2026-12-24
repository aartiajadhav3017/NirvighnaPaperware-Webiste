import { useState, useRef } from "react";
import { useSearchParams } from "react-router-dom";
import { Search, X, ZoomIn } from "lucide-react";
import { products, categories } from "../data/products";
import { WhatsAppButton } from "../components/Common";

function ProductFilter({ category, query, setQuery, choose }) {
  return (
    <>
      <label className="relative block max-w-lg my-6">
        <Search className="absolute top-3 left-3" />
        <input
          type="search"
          aria-label="Search products"
          style={{ paddingLeft: 46 }}
          placeholder="Search products"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
      </label>
      <div className="flex flex-wrap gap-2">
        {["All", ...categories].map((c) => (
          <button
            className="chip"
            aria-pressed={c === category}
            key={c}
            onClick={() => choose(c)}
          >
            {c}
          </button>
        ))}
      </div>
    </>
  );
}
function ProductCard({ options, preview }) {
  const [choice, setChoice] = useState("");
  const product = options.find((p) => p.name === choice) ?? options[0];
  const { name, image } = product;
  return (
    <article className="card flex flex-col">
      <button
        aria-label={"Preview " + name}
        className="relative"
        onClick={() => preview(product)}
      >
        <img loading="lazy" src={image} alt="" />
        <ZoomIn
          className="absolute right-3 bottom-3 bg-white rounded-full p-1"
          size={30}
        />
      </button>
      {options.length === 1 ? (
        <strong className="grow">{name}</strong>
      ) : (
        <div className="grow flex items-center px-3 py-2">
          <select
            aria-label={"Choose product for " + options[0].name}
            value={name}
            onChange={(e) => setChoice(e.target.value)}
          >
            {options.map((p) => (
              <option key={p.name}>{p.name}</option>
            ))}
          </select>
        </div>
      )}
      <WhatsAppButton
        className="btn m-3 mt-0"
        message={
          "I am interested in " +
          name +
          ". Please share the price and availability."
        }
      >
        Enquire Now
      </WhatsAppButton>
    </article>
  );
}
export default function Catalogue() {
  const [params, setParams] = useSearchParams();
  const category = categories.includes(params.get("category"))
    ? params.get("category")
    : "All";
  const [query, setQuery] = useState("");
  const [selected, select] = useState();
  const dialog = useRef();
  function choose(c) {
    setParams(c === "All" ? {} : { category: c });
    setQuery("");
  }
  const results = products.filter(
    (p) =>
      (category === "All" || p.category === category) &&
      p.name.toLowerCase().includes(query.trim().toLowerCase()),
  );
  const cards = Object.values(Object.groupBy(results, (p) => p.image));
  return (
    <section className="wrap blockPad">
      <h1>Product Catalogue</h1>
      <p>
        Choose an option below each shared photo. Confirm the exact design and
        finish when enquiring.
      </p>
      <ProductFilter {...{ category, query, setQuery, choose }} />
      <p role="status">
        {results.length
          ? cards.length + (cards.length === 1 ? " design" : " designs")
          : "No matching products. "}{" "}
        {!results.length && (
          <button className="underline" onClick={() => choose("All")}>
            Reset filters
          </button>
        )}
      </p>
      <div
        key={category}
        className="catalogueGrid grid gap-5 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4"
      >
        {cards.map((options) => (
          <ProductCard
            key={options[0].image}
            options={options}
            preview={(p) => {
              select(p);
              dialog.current.showModal();
            }}
          />
        ))}
      </div>
      <dialog
        ref={dialog}
        aria-label="Product preview"
        onClick={() => dialog.current.close()}
      >
        <button
          aria-label="Close preview"
          className="absolute top-3 right-3 rounded-full p-2 bg-white"
        >
          <X />
        </button>
        {selected && <img src={selected.image} alt={selected.name} />}
        {selected?.name === "Drona" && (
          <img src="/images/products/drona-side.webp" alt="Drona side view" />
        )}
        <div className="p-4">{selected?.name} · Illustrative image</div>
      </dialog>
    </section>
  );
}
