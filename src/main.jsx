import { createRoot } from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import "@fontsource-variable/inter/index.css";
import "./style.css";
import Layout from "./layouts/Layout";
import Home from "./pages/Home";
import Catalogue from "./pages/Catalogue";
import { About, Orders, ContactSection } from "./pages/Info";
import QuotationForm from "./components/QuotationForm";

createRoot(document.getElementById("root")).render(
  <BrowserRouter>
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="products" element={<Catalogue />} />
        <Route path="about" element={<About />} />
        <Route path="orders" element={<Orders />} />
        <Route path="contact" element={<ContactSection />} />
        <Route path="quote" element={<QuotationForm />} />
      </Route>
    </Routes>
  </BrowserRouter>,
);
