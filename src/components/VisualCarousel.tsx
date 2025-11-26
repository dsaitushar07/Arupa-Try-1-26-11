import Heart from "../assets/Heart_4.jpg";
import FinanceImg from "../assets/Fin_1.jpg";
import TechImg from "../assets/Tech_2.jpg";
import LegalImg from "../assets/Legal_2.jpg";
import BusinessImg from "../assets/Bin_2.jpg";
import CareerImg2 from "../assets/a career.png";

const cards = [
  {
    icon: Heart,
    label: "Healthcare",
    color: "text-red-400",
    gradient: "from-red-500/20 to-red-600/20",
  },
  {
    icon: FinanceImg,
    label: "Finance",
    color: "text-blue-400",
    gradient: "from-blue-500/20 to-blue-600/20",
  },
  {
    icon: TechImg,
    label: "Technology",
    color: "text-violet-400",
    gradient: "from-violet-500/20 to-violet-600/20",
  },
  {
    icon: LegalImg,
    label: "Legal",
    color: "text-amber-400",
    gradient: "from-amber-500/20 to-amber-600/20",
  },
  {
    icon: CareerImg2,
    label: "Career",
    color: "text-emerald-400",
    gradient: "from-emerald-500/20 to-emerald-600/20",
  },
  {
    icon: BusinessImg,
    label: "Business",
    color: "text-indigo-400",
    gradient: "from-indigo-500/20 to-indigo-600/20",
  },
];

const VisualCarousel = () => {
  const scrollToBeta = () => {
    document.getElementById("beta")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="relative bg-[#0B0B0F] text-white py-20 overflow-hidden">
      {/* Heading */}
      <div className="text-center mb-16 px-4">
        <h2 className="text-4xl md:text-7xl font-bold mb-4 bg-indigo-300 bg-clip-text text-transparent font-inter">
          Expertise Across Industries
        </h2>

        <p className="text-gray-300 text-xl max-w-2xl mx-auto font-quick">
          Cutting-edge AI solutions tailored for your sector
        </p>
      </div>

      {/* CAROUSEL */}
      <div className="relative w-full overflow-hidden select-none">
        {/* Left Gradient Fade */}
        <div className="absolute left-0 top-0 w-40 h-full bg-gradient-to-r from-[#0B0B0F] via-[#0B0B0F]/80 to-transparent z-10 pointer-events-none" />

        {/* Right Gradient Fade */}
        <div className="absolute right-0 top-0 w-40 h-full bg-gradient-to-l from-[#0B0B0F] via-[#0B0B0F]/80 to-transparent z-10 pointer-events-none" />

        {/* AUTOPLAY MARQUEE */}
        <div
          className="flex gap-6 w-max py-8 will-change-transform"
          style={{
            animation: "marquee 25s linear infinite",
          }}
          onMouseEnter={(e) =>
            (e.currentTarget.style.animationPlayState = "paused")
          }
          onMouseLeave={(e) =>
            (e.currentTarget.style.animationPlayState = "running")
          }
        >
          {[...cards, ...cards].map((card, i) => (
            <div
              key={i}
              onClick={scrollToBeta}
              className="group relative select-none shrink-0 cursor-pointer"
            >
              {/* Glow Background */}
              <div
                className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${card.gradient} 
                opacity-0 group-hover:opacity-100 transition-all duration-700 blur-xl`}
              />

              {/* Card */}
              <div
                className="relative w-52 h-48 md:w-60 md:h-52 
                  rounded-2xl border border-gray-800 bg-gray-900/50 
                  backdrop-blur-md p-6 
                  transition-all duration-700 
                  group-hover:border-gray-700 
                  group-hover:bg-gray-900/80 
                  group-hover:-translate-y-3 
                  group-hover:shadow-2xl 
                  overflow-hidden"
              >
                {/* Gloss Effect */}
                <div className="absolute inset-0 bg-gradient-to-br from-white/0 via-white/5 to-white/0 opacity-0 group-hover:opacity-100 transition-opacity duration-700" />

                {/* Content */}
                <div className="relative z-10 flex flex-col items-center justify-center h-full">
                  <div className="mb-6 relative w-20 h-20">
                    <img
                      src={card.icon}
                      alt={card.label}
                      className="w-full h-full object-cover rounded-xl 
                    transition-transform duration-700 
                    group-hover:scale-110 group-hover:rotate-3"
                    />
                  </div>

                  <div className="font-bold text-lg md:text-xl text-white tracking-wide">
                    {card.label}
                  </div>
                </div>

                {/* Borders animation */}
                <div className="absolute top-0 left-0 w-8 h-8 border-t-2 border-l-2 border-blue-500 rounded-tl-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <div className="absolute bottom-0 right-0 w-8 h-8 border-b-2 border-r-2 border-blue-500 rounded-br-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="flex flex-col items-center gap-4 mt-16">
        <div
          className="relative bg-gray-900 border border-gray-800 rounded-full px-6 py-3
          transition-all duration-300 hover:bg-gradient-to-r hover:from-blue-600/20 hover:to-violet-600/20 
          hover:border-blue-500/40 hover:shadow-[0_0_15px_rgba(80,80,255,0.4)]"
        >
          <span className="text-gray-300 text-sm font-medium tracking-wider transition-colors duration-300 hover:text-white">
            Scroll for Beta Access
          </span>
        </div>

        <div className="relative">
          <div className="w-6 h-6 text-gray-400 animate-bounce">↓</div>
        </div>
      </div>

      {/* ANIMATIONS */}
      <style>{`
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
      `}</style>
    </div>
  );
};

export default VisualCarousel;
