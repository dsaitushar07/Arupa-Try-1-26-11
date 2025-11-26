import { FaYoutube, FaInstagram, FaTwitter, FaLinkedin } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="relative w-full bg-[#0B0B0F] text-gray-300 pt-2 pb-4 px-6 overflow-hidden border-t border-white/10">
      {/* Soft Glow Behind Footer */}
      <div className="absolute inset-0 flex justify-center pointer-events-none">
        <div className="w-[650px] h-[650px] bg-blue-500/10 blur-[130px] rounded-full" />
      </div>

      <div className="relative max-w-6xl mx-auto">
        {/* Top section */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-5 mb-2">
          {/* Brand */}
          <div className="flex flex-col items-center md:items-start text-center md:text-left">
            <h3 className="text-4xl font-black bg-gradient-to-r from-blue-400 to-violet-500 bg-clip-text text-transparent">
              Arupa AI
            </h3>
            <p className="text-gray-400 mt-2 max-w-sm font-quick">
              Empowering innovation through trusted artificial intelligence.
            </p>
          </div>

          {/* Social Icons */}
          <div className="flex items-center gap-5">
            {/* YOUTUBE */}
            <a
              href="#"
              className="group p-2 rounded-full border border-white/10 bg-white/5 hover:bg-white/10 backdrop-blur-md transition-all"
            >
              <FaYoutube className="text-lg text-gray-300 group-hover:text-red-400" />
            </a>

            {/* INSTAGRAM */}
            <a
              href="#"
              className="group p-2 rounded-full border border-white/10 bg-white/5 hover:bg-white/10 backdrop-blur-md transition-all"
            >
              <FaInstagram className="text-lg text-gray-300 group-hover:text-pink-400" />
            </a>

            {/* TWITTER */}
            <a
              href="#"
              className="group p-2 rounded-full border border-white/10 bg-white/5 hover:bg-white/10 backdrop-blur-md transition-all"
            >
              <FaTwitter className="text-lg text-gray-300 group-hover:text-blue-400" />
            </a>

            {/* LINKEDIN */}
            <a
              href="#"
              className="group p-2 rounded-full border border-white/10 bg-white/5 hover:bg-white/10 backdrop-blur-md transition-all"
            >
              <FaLinkedin className="text-lg text-gray-300 group-hover:text-blue-500" />
            </a>
          </div>
        </div>

        {/* Divider */}
        <div className="w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent mb-2" />

        {/* Bottom Section */}
        <p className="text-center text-gray-400 text-sm font-quick">
          © 2025 Arupa AI Private Limited. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
