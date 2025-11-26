import React, { useState, useEffect } from "react";

const Navbar: React.FC = () => {
  const [visible, setVisible] = useState(true);
  const [lastY, setLastY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const currentY = window.scrollY;

      // ChatGPT-style behavior: hide on scroll down, show on scroll up
      const scrollingDown = currentY > lastY;

      if (scrollingDown && currentY > 80) {
        setVisible(false);
      } else {
        setVisible(true);
      }

      setLastY(currentY);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [lastY]);

  return (
    <nav
      className={`
        fixed top-0 left-0 w-full z-50
        transition-all duration-300 ease-out
        border-b border-white/10
        backdrop-blur-xl bg-black/70

        ${visible ? "translate-y-0 opacity-100" : "-translate-y-full opacity-0"}
      `}
    >
      <div className="max-w-[1400px] mx-auto px-6 py-4 flex justify-between items-center">
        {/* LOGO */}
        <a href="/" className="cursor-pointer shrink-0">
          <span
            className="
              text-2xl font-extrabold tracking-tight
              bg-gradient-to-r from-blue-400 to-violet-500 
              bg-clip-text text-transparent
            "
          >
            ARUPA.AI
          </span>
        </a>

        {/* CTA BUTTON */}
        <a
          href="#beta"
          className="
            px-7 py-3 rounded-full font-semibold text-base
            bg-white/10 backdrop-blur-md border border-white/20
            text-gray-200 hover:text-white
            transition-all 
            hover:bg-white/20 hover:border-white/30 
            flex items-center gap-2 shrink-0
          "
        >
          <span className="text-amber-100">Join Beta</span>
          <div className="w-2 h-2 rounded-full bg-gradient-to-r from-blue-500 to-violet-500 animate-pulse shrink-0"></div>
        </a>
      </div>
    </nav>
  );
};

export default Navbar;
