import Header from "./components/Header";
import Hero from "./components/Hero";
import Steps from "./components/Steps";
import Problem from "./components/Problem";
import WhoDoesWhat from "./components/WhoDoesWhat";
import Calculator from "./components/Calculator";
import Offer from "./components/Offer";
import Faq from "./components/Faq";
import Footer from "./components/Footer";
import { useReveal } from "./lib/useReveal";

export default function App() {
  useReveal();
  return (
    <>
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      <Header />
      <main id="main-content">
        <Hero />
        <Steps />
        <Problem />
        <WhoDoesWhat />
        <Calculator />
        <Offer />
        <Faq />
      </main>
      <Footer />
    </>
  );
}
