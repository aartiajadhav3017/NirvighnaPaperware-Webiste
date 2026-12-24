import { useSearchParams } from "react-router-dom";
import { products } from "../data/products";
import { whatsapp } from "../utils/links";

export default function QuotationForm() {
  const [params] = useSearchParams();
  function submit(e) {
    e.preventDefault();
    const details = Array.from(new FormData(e.currentTarget))
      .filter(([, v]) => v.trim())
      .map(([key, value]) => key + ": " + value.trim())
      .join("\n");
    window.open(
      whatsapp("please share a quotation.\n" + details),
      "_blank",
      "noopener,noreferrer",
    );
  }
  return (
    <section className="wrap blockPad max-w-3xl">
      <h1>Get a Quotation</h1>
      <p>
        Review and send your enquiry in WhatsApp. All fields are required unless
        marked optional.
      </p>
      <form onSubmit={submit} className="grid sm:grid-cols-2 gap-5">
        <label>
          Customer Name
          <input
            name="Customer Name"
            autoComplete="name"
            required
            pattern=".*\S.*"
            maxLength="80"
          />
        </label>
        <label>
          Mobile Number
          <input
            name="Mobile Number"
            autoComplete="tel"
            type="tel"
            required
            pattern="(?:\+91[ ]?)?[0-9]{10}"
            title="Enter 10 digits, optionally preceded by +91"
            placeholder="10-digit Indian number"
          />
        </label>
        <label>
          Business Name (optional)
          <input
            name="Business Name"
            autoComplete="organization"
            maxLength="100"
          />
        </label>
        <label>
          Customer Type
          <select
            name="Customer Type"
            defaultValue={
              params.get("type") === "Retail" ? "Retail" : "Wholesale"
            }
          >
            <option>Wholesale</option>
            <option>Retail</option>
          </select>
        </label>
        <label>
          Product Selection
          <select name="Product" required defaultValue="">
            <option value="">Select a product</option>
            {products.map((p) => (
              <option key={p.name}>{p.name}</option>
            ))}
          </select>
        </label>
        <label>
          Required Quantity
          <input
            name="Required Quantity"
            required
            type="number"
            min="1"
            max="999999999"
          />
        </label>
        <label className="sm:col-span-2">
          Delivery Location
          <input
            name="Delivery Location"
            pattern=".*\S.*"
            required
            maxLength="180"
          />
        </label>
        <label className="sm:col-span-2">
          Additional Requirements (optional)
          <textarea name="Additional Requirements" maxLength="500" />
        </label>
        <button className="btn">Continue to WhatsApp</button>
      </form>
    </section>
  );
}
