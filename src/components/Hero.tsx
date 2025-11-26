import React, { useState } from "react";
import { ArrowRight } from "lucide-react";
import useTypewriter from "../hooks/useTypeWriter";
import { StripedPattern } from "./magicui/striped-pattern";
import { BorderBeam } from "./ui/border-beam";

const QUESTIONS = [
  "How can I transition from software engineer to AI researcher?",
  "What's the latest treatment protocol for Type 2 diabetes?",
  "Should I invest in emerging markets during 2025?",
  "How do I optimize AWS costs for my startup?",
  "What are the legal implications of AI-generated content?",
];

interface HeroProps {
  setPreFilledQuestion: (q: string) => void;
}

const Hero: React.FC<HeroProps> = ({ setPreFilledQuestion }) => {
  const placeholderText = useTypewriter(QUESTIONS);
  const [inputValue, setInputValue] = useState("");

  const handleAsk = (e: React.FormEvent) => {
    e.preventDefault();
    setPreFilledQuestion(inputValue);
    document.getElementById("beta")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="min-h-screen flex items-center pt-28 pb-20 bg-[#0B0B0F] text-white relative">
      <div className="container mx-auto px-6 max-w-[1400px] relative">
        <div className="text-center max-w-7xl mx-auto">
          {/* Badge */}
          <div
            className="inline-block px-6 py-2 mb-4 bg-neutral-900 backdrop-blur-md 
                       border border-white/20 rounded-full text-sm font-semibold tracking-wide 
                       animate-fade-up opacity-0 font-quick text-amber-100"
            style={{ animationDelay: "0ms" }}
          >
            Building The NextGen AI Experience
            <BorderBeam
              duration={6}
              size={400}
              className="from-transparent via-red-700 to-transparent"
            />
            <BorderBeam
              duration={6}
              delay={3}
              size={400}
              borderWidth={2}
              className="from-transparent via-blue-500 to-transparent"
            />
          </div>

          {/* Heading */}
          <div className="relative mb-12 flex justify-center items-center max-w-full">
            {" "}
            {/* BIG GLOW — placed BEFORE the heading and NOT nested inside max-width containers */}{" "}
            <div className="absolute inset-0 flex justify-center items-center pointer-events-none">
              {" "}
              <div className="w-[350px] h-[350px] sm:w-[500px] sm:h-[500px]">
                {" "}
                <StripedPattern className="absolute inset-0 opacity-40 [mask-image:radial-gradient(circle,white,transparent)]" />{" "}
              </div>{" "}
            </div>{" "}
            {/* The heading stays simple and is NOT responsible for glow layout */}{" "}
            <h1
              className="relative text-center text-4xl md:text-7xl lg:text-8xl font-black leading-[1.05] text-white tracking-wide animate-fade-up opacity-0 font-russo py-8 max-w-full"
              style={{ animationDelay: "120ms" }}
            >
              {" "}
              Ask Anything. <br /> Get Answers <br />{" "}
              <span className="bg-gradient-to-r from-blue-500 to-violet-500 bg-clip-text text-transparent pl-1">
                {" "}
                You Can Trust.{" "}
              </span>{" "}
            </h1>{" "}
          </div>
          {/* Search Bar */}
          <div
            className="max-w-3xl mx-auto mb-16 animate-fade-up opacity-0 px-3"
            style={{ animationDelay: "240ms" }}
          >
            <form
              onSubmit={handleAsk}
              className="
                relative flex items-center 
                bg-white/10 backdrop-blur-xl border border-white/20
                rounded-full px-4 py-3 shadow-lg
              "
            >
              <input
                type="text"
                className="
                  flex-1 bg-transparent border-none outline-none
                  text-gray-100 placeholder-gray-400 
                  text-base sm:text-lg
                  pr-14
                "
                placeholder={placeholderText || "Ask a question..."}
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
              />

              {/* ChatGPT-style circular button */}
              <button
                type="submit"
                className="
                  absolute right-3
                  w-9 h-9 sm:w-11 sm:h-11
                  bg-amber-100 text-black rounded-full
                  flex items-center justify-center
                  transition-transform hover:scale-105 active:scale-95
                  shadow-md
                "
              >
                <ArrowRight className="w-5 h-5" />
              </button>
            </form>

            <p className="text-center text-amber-100/70 mt-4 text-sm font-quick">
              Try asking about healthcare, finance, technology, legal, or career
              advice
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
