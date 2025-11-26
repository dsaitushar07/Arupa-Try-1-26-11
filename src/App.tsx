import { useState } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import BetaSection from "./components/BetaSection";
import VisualCarousel from "./components/VisualCarousel";
import Footer from "./components/Footer";
function App() {
  const [preFilledQuestion, setPreFilledQuestion] = useState("");

  return (
    <div className="font-sans text-white bg-[#0B0B0F] text-white antialiased selection:bg-black selection:text-white">
      <Navbar />
      <main>
        <Hero setPreFilledQuestion={setPreFilledQuestion} />
        <VisualCarousel></VisualCarousel>
        <BetaSection preFilledQuestion={preFilledQuestion} />
      </main>
      <Footer></Footer>
    </div>
  );
}

export default App;
