import { motion } from "framer-motion";
import {
  ArrowRight,
  Download,
  PlayCircle,
  Sparkles,
  CheckCircle2,
  Eye,
  School,
  Trophy,
  GraduationCap,
} from "lucide-react";
import ImageCarousel from "./ImageCarousel";

const badges = [
  "NEP 2020 Aligned",
  "National-Level Olympiad",
  "AI Literacy Initiative",
];

const features = [
  "🧠 Logical Thinking",
  "🤖 AI Awareness",
  "🏆 National Recognition",
  "🎯 Fun Learning",
];

export function Hero() {
  const carouselImages = [
    // { src: "/images/banner.png", alt: "University of Essex Campus" },

    { src: "/images/banner3.jpeg", alt: "University of Essex Entrance" },
    { src: "/images/banner2.jpeg", alt: "University of Essex Building" },
    // { src: "/images/Sr_awardbanner.png", alt: "Sr. Awards"},
    // { src: "/images/Jr_awardbanner.png", alt: "Jr. Awards"},
    { src: "/images/NEPbanner.png", alt: "NEP Allignment"},
    { src: "/images/banner4.jpeg", alt: "Aerial view of University of Essex" },
  ];
  return (
    <section
      id="home"
      className="relative overflow-hidden bg-[linear-gradient(180deg,#fcfeff_0%,#f7fbff_100%)] px-5 py-16 lg:px-8 lg:py-20"
    >
    {/* Academic Collaborator + Prize Pool */}
<div className="relative mx-auto flex w-full max-w-5xl flex-wrap items-center justify-center gap-6 px-5 sm:gap-8 lg:gap-10">

  {/* Academic Collaborator */}
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.7, delay: 0.15 }}
    className="relative z-10 -mt-10 mb-12 flex w-fit max-w-full items-center gap-4 rounded-2xl border border-amber-300 bg-gradient-to-r from-amber-50 via-orange-50 to-blue-50 px-5 py-3 shadow-xl shadow-amber-200/40 backdrop-blur-md sm:px-6"
  >
    <div className="text-left">
      <p className="whitespace-nowrap text-xs font-semibold uppercase tracking-[0.15em] text-blue-600">
        Academic Collaborator
      </p>
    </div>

    <div className="h-10 w-px shrink-0 bg-gradient-to-b from-transparent via-slate-300 to-transparent" />

    <img
      src="/goldsmiths-logo.png"
      alt="Goldsmiths University of London"
      className="h-14 w-auto shrink-0 object-contain transition-transform duration-300 hover:scale-105 sm:h-16"
    />
  </motion.div>

  {/* Desktop Prize Pool */}
  <motion.a
    href="#awards"
    animate={{ y: [0, -10, 0] }}
    transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
    className="relative z-10 mb-12 hidden shrink-0 items-center gap-3 rounded-2xl bg-gradient-to-br from-amber-400 to-yellow-500 py-3 pl-4 pr-5 shadow-xl shadow-amber-200/60 transition-transform hover:scale-105 lg:flex"
  >
    <div className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-white/25">
      <Trophy className="h-5 w-5 text-white" />
    </div>

    <div className="text-left">
      <p className="text-[11px] font-bold uppercase leading-none tracking-wide text-white/90">
        Prize Pool
      </p>
      <p className="mt-1 text-base font-extrabold leading-tight text-white">
        ₹1 Lakh+
      </p>
    </div>
  </motion.a>

</div>

{/* Main Hero Content */}
<div className="relative mx-auto max-w-5xl px-5 text-center lg:px-8">

  {/* Top Badge */}
  <motion.div
    initial={{ opacity: 0, y: 10 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.5 }}
    className="relative mb-6 flex justify-center"
  >
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-5 py-2.5 text-sm font-semibold text-slate-700 shadow-sm"
    >
      <Sparkles className="h-4 w-4" />
      🇮🇳 India's First National AI Literacy Olympiad
    </motion.div>
  </motion.div>

  {/* Mobile Prize Pool */}
  <motion.div
    initial={{ opacity: 0, y: 15 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.6, delay: 0.15 }}
    className="mb-6 flex flex-wrap justify-center gap-3 lg:hidden"
  >
    <a
      href="#awards"
      className="flex items-center gap-2 rounded-2xl bg-gradient-to-br from-amber-400 to-yellow-500 py-2.5 pl-3 pr-4 shadow-lg shadow-amber-200/60"
    >
      <Trophy className="h-4 w-4 text-white" />
      <span className="text-sm font-extrabold text-white">
        ₹1 Lakh+ Prize Pool
      </span>
    </a>
  </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="flex justify-center mb-8"
        >
          <ImageCarousel images={carouselImages} />
        </motion.div>

        {/* Heading */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.05 }}
          className="mx-auto text-5xl font-semibold leading-tight tracking-tight text-slate-900 sm:text-6xl lg:text-7xl"
        >
          National AI Literacy{" "}
          <span className="text-blue-700">
            Olympiad
          </span>
          <span className="block text-5xl sm:text-6xl mt-4">
            NAILO 2027
          </span>
        </motion.h1>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="mx-auto mt-6 inline-flex items-center justify-center gap-3 rounded-full bg-blue-600 px-5 py-3 text-sm font-semibold text-white shadow-lg sm:text-base"
        >
          🎉 ₹1 Lakh+ Prize Pool | Win cash awards, trophies and national recognition
        </motion.div>

        

        {/* Subtext */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.15 }}
          className="mx-auto mt-6 max-w-3xl text-xl font-medium leading-relaxed text-slate-600 lg:text-2xl"
        >
          The National Assessment for Computational Thinking &
          Artificial Intelligence Literacy
          <span className="mt-3 block font-semibold text-slate-900">
            Empowering the next generation of digital thinkers
          </span>
        </motion.p>

        {/* Highlight Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.25 }}
          className="mx-auto mt-6 inline-flex items-center justify-center gap-3 rounded-2xl border border-slate-200 bg-white px-6 py-4 text-base font-semibold text-slate-700 shadow-sm"
        >
          <CheckCircle2 className="w-5 h-5" />
          No coding required. Just logic, creativity & curiosity
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="mt-6 flex flex-wrap justify-center gap-3"
        >
          <div className="rounded-2xl border border-blue-100 bg-blue-50 px-4 py-3 text-sm font-semibold text-slate-700 shadow-sm">
            <span className="block text-[11px] uppercase tracking-[0.2em] text-blue-700">
              Registration Deadline
            </span>
            <span className="mt-1 block text-base text-slate-900">30 August 2027</span>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-700 shadow-sm">
            <span className="block text-[11px] uppercase tracking-[0.2em] text-slate-500">
              Examination Date
            </span>
            <span className="mt-1 block text-base text-slate-900">21 November 2027</span>
          </div>
        </motion.div>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.35 }}
          className="mt-10 flex flex-wrap justify-center gap-4"
        >
          <a
            href="https://rzp.io/rzp/sKBaz3gm"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-2xl bg-blue-600 px-8 py-4 text-base font-semibold text-white shadow-sm transition hover:bg-blue-700"
          >
            🚀 Register Now ₹399
          </a>

          <a
            href="https://forms.gle/9HxrA5zhMAnMp7oE6"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-2xl border border-slate-200 bg-slate-50 px-8 py-4 text-base font-semibold text-slate-700 shadow-sm transition hover:bg-white"
          >
            <School className="w-5 h-5" />
            Register Your School
          </a>

          <a
            href="/syllabus"
            className="inline-flex items-center gap-2 rounded-2xl border border-slate-200 bg-white px-8 py-4 text-base font-semibold text-slate-700 shadow-sm transition hover:border-blue-300 hover:text-blue-700"
          >
            <Eye className="w-5 h-5" />
            View Syllabus
          </a>

        </motion.div>

        {/* Child-Friendly Feature Cards */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.45 }}
          className="mt-10 flex justify-center gap-5 flex-wrap"
        >
          {features.map((item) => (
            <div
              key={item}
              className="rounded-2xl border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-slate-700 shadow-sm transition hover:border-blue-200 hover:text-blue-700"
            >
              {item}
            </div>
          ))}
        </motion.div>

        {/* Bottom Badges */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.55 }}
          className="mt-10 flex flex-wrap justify-center gap-3"
        >
          {badges.map((b) => (
            <span
              key={b}
              className="rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 shadow-sm"
            >
              ⭐ {b}
            </span>
          ))}
        </motion.div>
      </div>
    </section>
  );
}