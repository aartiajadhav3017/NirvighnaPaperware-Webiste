import { Outlet } from "react-router-dom";
import { Header, Footer } from "../components/Common";
export default function Layout() {
  return (
    <>
      <Header />
      <main>
        <Outlet />
      </main>
      <Footer />
    </>
  );
}
