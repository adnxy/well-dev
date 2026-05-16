import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Analyzer from "./components/Analyzer";
import Features from "./components/Features";
import Newsletter from "./components/Newsletter";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="flex-1">
        <Hero />
        <Analyzer />
        <Features />
        <Newsletter />
      </main>
      <Footer />
    </>
  );
}
