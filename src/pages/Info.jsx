import { Link } from "react-router-dom";
import {
  Utensils,
  ChefHat,
  Heart,
  Store,
  Truck,
  Flower,
  School,
  Boxes,
  Check,
  Navigation,
  ArrowRight,
} from "lucide-react";
import { business as b, addressQuery, directions } from "../data/business";
import { Phones, WhatsAppButton } from "../components/Common";

export function About() {
  return (
    <section className="bg-white">
      <div className="wrap blockPad">
        <div className="grid md:grid-cols-2 gap-10 items-center">
          <img
            className="rounded-2xl w-full"
            loading="lazy"
            src="/images/products/assortment.webp"
            alt="Nirvighna Paperware round and compartment plates in orange, green and silver"
          />
          <div>
            <h2>About Nirvighna Paperware</h2>
            <p>
              Nirvighna Paperware, based in Karjat, Raigad, Maharashtra, offers
              a wide range of disposable paperware products for wholesale and
              retail customers.
            </p>
            <p>
              We cater to hotels, restaurants, caterers, food stalls, event
              organisers, retailers and individual customers. Our focus is on
              providing quality products, competitive pricing and reliable
              customer service.
            </p>
          </div>
        </div>
        <h2 className="mt-14">Why Choose Us</h2>
        <ul className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-6">
          {[
            "Quality Paperware Products",
            "Wide Product Selection",
            "Wholesale & Retail Availability",
            "Bulk Order Enquiries",
            "Competitive Pricing",
            "Customer-Focused Service",
          ].map((x) => (
            <li key={x} className="flex gap-2">
              <Check color="#4533ac" />
              {x}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
export function Orders() {
  return (
    <section className="wrap blockPad">
      <h2>Wholesale & Retail</h2>
      <div className="grid md:grid-cols-2 gap-6 mt-7">
        {["Wholesale", "Retail"].map((type, i) => (
          <div key={type} className="card p-7">
            <h3>{type} Orders</h3>
            <ul className="grid sm:grid-cols-2 gap-3 my-6">
              {(i
                ? [
                    "Household requirements",
                    "Birthday parties",
                    "Weddings",
                    "Religious functions",
                    "Festivals",
                    "Small events",
                  ]
                : [
                    "Distributors",
                    "Retail shops",
                    "Hotels and restaurants",
                    "Caterers",
                    "Event organisers",
                    "Food businesses",
                  ]
              ).map((x) => (
                <li key={x}>{x}</li>
              ))}
            </ul>
            <Link className="btn" to={"/quote?type=" + type}>
              {i ? "Enquire for Retail Order" : "Get Wholesale Quotation"}{" "}
              <ArrowRight />
            </Link>
          </div>
        ))}
      </div>
      <h2 className="mt-14">Industries We Serve</h2>
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mt-8">
        {[Utensils, ChefHat, Heart, Store, Truck, Flower, School, Boxes].map(
          (Icon, i) => (
            <div key={i}>
              <Icon color="#4533ac" className="mb-2" />
              {
                [
                  "Hotels & Restaurants",
                  "Catering Businesses",
                  "Wedding & Event Organisers",
                  "Retail Shops",
                  "Food Stalls",
                  "Religious Functions",
                  "Canteens",
                  "Distributors & Wholesalers",
                ][i]
              }
            </div>
          ),
        )}
      </div>
    </section>
  );
}
export function ContactSection() {
  return (
    <section className="bg-white">
      <div className="wrap blockPad grid md:grid-cols-2 gap-8">
        <div>
          <h2>Contact Us</h2>
          <h3 className="mt-5">{b.name}</h3>
          <p>{b.address}</p>
          <strong>Contact Person · {b.person}</strong>
          <div className="grid gap-3 my-5">
            <Phones />
          </div>
          <div className="actions">
            <WhatsAppButton className="btn">WhatsApp Enquiry</WhatsAppButton>
            <a className="btn outlineBtn" href={directions}>
              <Navigation />
              Get Directions
            </a>
          </div>
          <small>
            Directions use the street address. Call to confirm the exact
            entrance.
          </small>
        </div>
        <iframe
          className="rounded-xl w-full min-h-80 h-full"
          title="Google Maps address search"
          loading="lazy"
          src={
            "https://www.google.com/maps?q=" + addressQuery + "&output=embed"
          }
        />
      </div>
    </section>
  );
}
