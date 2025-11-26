// import React, { useState, useEffect } from "react";
// import {
//   Rocket,
//   CheckCircle,
//   ArrowRight,
//   Calendar,
//   Loader2,
// } from "lucide-react";

// interface BetaSectionProps {
//   preFilledQuestion: string;
// }

// const BetaSection: React.FC<BetaSectionProps> = ({ preFilledQuestion }) => {
//   const [isSuccess, setIsSuccess] = useState(false);
//   const [isSubmitting, setIsSubmitting] = useState(false);
//   const [formData, setFormData] = useState({
//     name: "",
//     email: "",
//     domain: "",
//     question: "",
//   });

//   useEffect(() => {
//     if (preFilledQuestion) {
//       setFormData((prev) => ({ ...prev, question: preFilledQuestion }));
//     }
//   }, [preFilledQuestion]);

//   const handleSubmit = async (e: React.FormEvent) => {
//     e.preventDefault();
//     setIsSubmitting(true);

//     // Simulate API call
//     await new Promise((resolve) => setTimeout(resolve, 1500));

//     console.log("Form Submitted:", formData);
//     setIsSubmitting(false);
//     setIsSuccess(true);
//   };

//   const handleChange = (
//     e: React.ChangeEvent<
//       HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
//     >
//   ) => {
//     setFormData({ ...formData, [e.target.id]: e.target.value });
//   };

//   return (
//     <section
//       id="beta"
//       className="min-h-screen flex items-center py-24 bg-gray-100"
//     >
//       <div className="container mx-auto px-6">
//         <div className="max-w-xl mx-auto text-center">
//           <div className="w-20 h-20 bg-black text-white rounded-full flex items-center justify-center text-3xl mx-auto mb-10 shadow-lg">
//             <Rocket className="w-8 h-8" />
//           </div>

//           <h2 className="text-4xl md:text-6xl font-black mb-4 text-black">
//             Join the Beta
//           </h2>
//           <p className="text-lg text-gray-600 mb-12">
//             Be among the first to experience NextGen AI
//           </p>

//           {!isSuccess ? (
//             <form
//               onSubmit={handleSubmit}
//               className="flex flex-col gap-5 text-left bg-white p-8 rounded-2xl shadow-sm border border-gray-200"
//             >
//               <input
//                 type="text"
//                 id="name"
//                 value={formData.name}
//                 onChange={handleChange}
//                 placeholder="Your Name"
//                 required
//                 className="w-full p-4 border-2 border-gray-200 rounded-xl text-base outline-none focus:border-black focus:ring-4 focus:ring-black/5 transition-all"
//               />
//               <input
//                 type="email"
//                 id="email"
//                 value={formData.email}
//                 onChange={handleChange}
//                 placeholder="Your Email"
//                 required
//                 className="w-full p-4 border-2 border-gray-200 rounded-xl text-base outline-none focus:border-black focus:ring-4 focus:ring-black/5 transition-all"
//               />
//               <select
//                 id="domain"
//                 value={formData.domain}
//                 onChange={handleChange}
//                 required
//                 className="w-full p-4 border-2 border-gray-200 rounded-xl text-base outline-none focus:border-black focus:ring-4 focus:ring-black/5 transition-all bg-white"
//               >
//                 <option value="">Select Your Domain</option>
//                 <option value="healthcare">Healthcare</option>
//                 <option value="finance">Finance</option>
//                 <option value="technology">Technology</option>
//                 <option value="legal">Legal</option>
//                 <option value="business">Business</option>
//                 <option value="other">Other</option>
//               </select>
//               <textarea
//                 id="question"
//                 value={formData.question}
//                 onChange={handleChange}
//                 placeholder="What would you like to ask? (optional)"
//                 rows={3}
//                 className="w-full p-4 border-2 border-gray-200 rounded-xl text-base outline-none focus:border-black focus:ring-4 focus:ring-black/5 transition-all min-h-[120px] resize-y"
//               />

//               <button
//                 type="submit"
//                 disabled={isSubmitting}
//                 className="bg-black text-white border-none rounded-full py-4 px-8 text-lg font-bold cursor-pointer flex items-center justify-center gap-3 mt-2 hover:bg-gray-900 hover:-translate-y-1 hover:shadow-lg transition-all disabled:opacity-70 disabled:cursor-not-allowed"
//               >
//                 {isSubmitting ? (
//                   <>
//                     <Loader2 className="w-5 h-5 animate-spin" />
//                     Joining...
//                   </>
//                 ) : (
//                   <>
//                     <span>Join Waitlist</span>
//                     <ArrowRight className="w-5 h-5" />
//                   </>
//                 )}
//               </button>
//             </form>
//           ) : (
//             <div className="animate-fade-up">
//               <div className="w-24 h-24 bg-emerald-500 text-white rounded-full flex items-center justify-center text-4xl mx-auto mb-8 animate-[scaleIn_0.5s_ease]">
//                 <CheckCircle className="w-12 h-12" />
//               </div>
//               <h3 className="text-3xl font-extrabold mb-4 text-black">
//                 You're on the list!
//               </h3>
//               <p className="text-lg text-gray-600">
//                 We'll be in touch soon with early access details.
//               </p>
//             </div>
//           )}

//           <div className="inline-flex items-center gap-3 mt-12 px-7 py-4 bg-white border-2 border-black rounded-full font-bold text-sm text-black">
//             <Calendar className="w-4 h-4" />
//             Healthcare Pilot Q1 2026
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// };

// export default BetaSection;
import { BorderBeam } from "./ui/border-beam";
import React, { useState, useEffect } from "react";
import { useForm, type SubmitHandler } from "react-hook-form";
import { AnimatedGridPattern } from "@/components/ui/animated-grid-pattern";
import { cn } from "@/lib/utils";

import {
  CheckCircle,
  ArrowRight,
  Calendar,
  Loader2,
  AlertCircle,
} from "lucide-react";

interface BetaSectionProps {
  preFilledQuestion: string;
}

interface BetaFormData {
  name: string;
  email: string;
  domain: string;
  question: string;
}

const BetaSection: React.FC<BetaSectionProps> = ({ preFilledQuestion }) => {
  const [isSuccess, setIsSuccess] = useState(false);

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<BetaFormData>();

  useEffect(() => {
    if (preFilledQuestion) {
      setValue("question", preFilledQuestion);
    }
  }, [preFilledQuestion, setValue]);

  const GOOGLE_SHEET_URL =
    "https://script.google.com/macros/s/AKfycbz7FYeywaqTqVKWGP5UyTQVSuJxvXHsZKIG5JAhhKfzhnetZeqm5iISbzJsQf42DttVGw/exec";

  const onSubmit: SubmitHandler<BetaFormData> = async (data) => {
    try {
      const response = await fetch(GOOGLE_SHEET_URL, {
        method: "POST",
        body: JSON.stringify(data),
      });

      if (!response.ok) throw new Error("Failed to submit");

      setIsSuccess(true);
    } catch (err) {
      alert("Something went wrong. Please try again.");
    }
  };

  const inputClasses =
    "w-full p-4 bg-white/5 backdrop-blur-md border border-white/10 rounded-xl text-base text-gray-100 placeholder-gray-500 outline-none transition-all focus:border-blue-400/40 focus:ring-2 focus:ring-blue-600/20";

  const errorClasses =
    "text-red-400 text-xs mt-1 ml-1 font-quick flex items-center gap-1";

  return (
    <section
      id="beta"
      className="min-h-screen flex items-center py-20 bg-[#0B0B0F] relative overflow-hidden"
    >
      {/* FULL-WIDTH ANIMATED GRID PATTERN */}
      <AnimatedGridPattern
        numSquares={30}
        maxOpacity={0.15}
        duration={3}
        repeatDelay={1}
        className={cn(
          "absolute inset-0 -z-10",
          "opacity-40",
          "[mask-image:radial-gradient(600px_circle_at_center,white,transparent)]",
          "skew-y-6"
        )}
      />

      {/* CONTAINER */}
      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-xl mx-auto text-center">
          {/* Heading */}
          <h2 className="text-4xl md:text-6xl font-black text-indigo-300 font-inter tracking-wide">
            Join the Beta
          </h2>

          <p className="text-lg text-gray-400 mb-8 mt-4 font-quick">
            Be among the first to experience{" "}
            <span className="text-amber-100">NextGen AI</span>
          </p>

          {/* ───────────────── FORM ───────────────── */}
          {!isSuccess ? (
            <form
              onSubmit={handleSubmit(onSubmit)}
              className="
            flex flex-col gap-5 bg-white/5 backdrop-blur-xl 
            p-8 rounded-3xl border border-white/10 
            shadow-[0_0_40px_rgba(0,0,0,0.4)] transition-all shadow-lg shadow-indigo-400
          "
            >
              {/* Name */}
              <div>
                <input
                  type="text"
                  placeholder="Your Name"
                  {...register("name", { required: "Name is required" })}
                  className={inputClasses}
                />
                {errors.name && (
                  <span className={errorClasses}>
                    <AlertCircle className="w-3 h-3" />
                    {errors.name.message}
                  </span>
                )}
              </div>

              {/* Email */}
              <div>
                <input
                  type="email"
                  placeholder="Your Email"
                  {...register("email", {
                    required: "Email is required",
                    pattern: {
                      value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                      message: "Invalid email address",
                    },
                  })}
                  className={inputClasses}
                />
                {errors.email && (
                  <span className={errorClasses}>
                    <AlertCircle className="w-3 h-3" />
                    {errors.email.message}
                  </span>
                )}
              </div>

              {/* Domain */}
              <div className="relative">
                <select
                  {...register("domain", {
                    required: "Please select a domain",
                  })}
                  className={`
                ${inputClasses} 
                appearance-none cursor-pointer 
                bg-[#141417]/80 text-gray-200
              `}
                >
                  <option value="" className="bg-[#141417] text-gray-400">
                    Select Your Domain
                  </option>
                  <option
                    value="healthcare"
                    className="bg-[#141417] text-gray-100"
                  >
                    Healthcare
                  </option>
                  <option
                    value="finance"
                    className="bg-[#141417] text-gray-100"
                  >
                    Finance
                  </option>
                  <option
                    value="technology"
                    className="bg-[#141417] text-gray-100"
                  >
                    Technology
                  </option>
                  <option value="legal" className="bg-[#141417] text-gray-100">
                    Legal
                  </option>
                  <option
                    value="business"
                    className="bg-[#141417] text-gray-100"
                  >
                    Business
                  </option>
                  <option value="other" className="bg-[#141417] text-gray-100">
                    Other
                  </option>
                </select>

                <div className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none">
                  ▼
                </div>

                {errors.domain && (
                  <span className={errorClasses}>
                    <AlertCircle className="w-3 h-3" />
                    {errors.domain.message}
                  </span>
                )}
              </div>

              {/* Question */}
              <div>
                <textarea
                  rows={3}
                  placeholder="What would you like to ask? (optional)"
                  {...register("question")}
                  className={`${inputClasses} min-h-[120px] resize-y`}
                />
              </div>

              {/* Submit */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="
              bg-gradient-to-r from-blue-500 to-violet-500 
              rounded-full py-4 px-8 text-lg font-bold 
              text-white flex items-center justify-center gap-3
              transition-all hover:scale-[1.03] active:scale-[0.97]
              disabled:opacity-60 disabled:cursor-not-allowed
            "
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    Joining...
                  </>
                ) : (
                  <>
                    Join Waitlist
                    <ArrowRight className="w-5 h-5" />
                  </>
                )}
              </button>
            </form>
          ) : (
            <div className="animate-fade-up bg-white/5 backdrop-blur-xl p-10 rounded-3xl border border-white/10 shadow-lg">
              <div className="w-24 h-24 bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 rounded-full flex items-center justify-center text-4xl mx-auto mb-8">
                <CheckCircle className="w-12 h-12" />
              </div>

              <h3 className="text-3xl font-bold mb-4 text-white font-inter">
                You're on the list!
              </h3>
              <p className="text-lg text-gray-400 font-quick">
                We'll be in touch soon with early access details.
              </p>
            </div>
          )}

          {/* Pilot Badge */}
          <div className="inline-flex items-center gap-3 mt-8 px-7 py-3 bg-neutral-900/80 backdrop-blur-md border border-white/10 rounded-full font-bold text-sm text-gray-300 font-quick mb-8">
            <Calendar className="w-4 h-4 text-amber-100" />
            Healthcare Pilot Q1 2026
            <BorderBeam
              duration={6}
              size={300}
              className="from-transparent via-blue-500 to-transparent"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default BetaSection;
