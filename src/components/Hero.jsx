import { motion } from "framer-motion";
import {
  FaArrowRight,
  FaDownload,
  FaGithub,
  FaLinkedin,
  FaFacebook,
  FaEnvelope,
} from "react-icons/fa";
export default function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden bg-slate-950"
    >
      {/* Background */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute left-[-120px] top-[-120px] h-96 w-96 rounded-full bg-blue-500/20 blur-3xl" />
        <div className="absolute bottom-[-150px] right-[-100px] h-[450px] w-[450px] rounded-full bg-cyan-500/20 blur-3xl" />
        <div className="absolute left-1/2 top-1/2 h-80 w-80 -translate-x-1/2 -translate-y-1/2 rounded-full bg-purple-500/10 blur-3xl" />
    </div>

      <div className="relative z-10 mx-auto grid max-w-7xl grid-cols-1 items-center gap-20 px-6 lg:grid-cols-2">
        {/* LEFT */}
        <motion.div
          initial={{ opacity: 0, x: -60 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          {/* Badge */}
          <div className="mb-8 inline-flex items-center gap-3 rounded-full border border-blue-500/30 bg-blue-500/10 px-4 py-2">
            <span className="h-2 w-2 animate-pulse rounded-full bg-green-400"></span>

            <span className="text-sm text-blue-300">
              Available for Internship
            </span>
          </div>

          {/* Heading */}
          <h1 className="text-5xl font-black leading-tight md:text-7xl">
            Crafting
            <span className="block bg-gradient-to-r from-blue-400 via-cyan-400 to-purple-500 bg-clip-text text-transparent">
              Digital Experiences
            </span>
            That Inspire.
          </h1>

          {/* Description */}
          <p className="mt-8 max-w-xl text-lg leading-8 text-slate-400">
            I'm an BS Information Technology passionate about creating
            modern web applications, beautiful user interfaces, and meaningful
            digital experiences through clean code and thoughtful design.
          </p>

          {/* Buttons */}
          <div className="mt-10 flex flex-wrap gap-4">
            <button className="group flex items-center gap-3 rounded-xl bg-blue-600 px-7 py-4 font-semibold transition-all duration-300 hover:scale-105 hover:bg-blue-500">
              Explore Projects

              <FaArrowRight className="transition group-hover:translate-x-1" />
            </button>

           <a
  href="/pdf/Curriculum Vitae.pdf"
  download
  className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/5 px-7 py-4 font-semibold backdrop-blur-xl transition-all duration-300 hover:border-blue-500 hover:bg-white/10 hover:scale-105"
>
  <FaDownload />
  Resume
</a>
          </div>

          {/* Social */}
          <div className="mt-10 flex gap-5">
            <a
    href="https://github.com/henestydeguzman-arch"
    target="_blank"
    rel="noopener noreferrer"
    className="flex h-14 w-14 items-center justify-center rounded-2xl border border-white/10 bg-white/5 text-2xl backdrop-blur-xl transition-all duration-300 hover:-translate-y-2 hover:border-blue-500 hover:text-blue-400"
  >
    <FaGithub />
  </a>

  <a
    href="https://linkedin.com/in/henesty-de-guzman-8a4949381/"
    target="_blank"
    rel="noopener noreferrer"
    className="flex h-14 w-14 items-center justify-center rounded-2xl border border-white/10 bg-white/5 text-2xl backdrop-blur-xl transition-all duration-300 hover:-translate-y-2 hover:border-blue-500 hover:text-blue-400"
  >
    <FaLinkedin />
  </a>

  <a
    href="https://facebook.com/Henesty.deguzman.3998"
    target="_blank"
    rel="noopener noreferrer"
    className="flex h-14 w-14 items-center justify-center rounded-2xl border border-white/10 bg-white/5 text-2xl backdrop-blur-xl transition-all duration-300 hover:-translate-y-2 hover:border-blue-500 hover:text-blue-400"
  >
    <FaFacebook />
  </a>

  <a
    href="mailto: henestydeguzman@gmail.com"
    className="flex h-14 w-14 items-center justify-center rounded-2xl border border-white/10 bg-white/5 text-2xl backdrop-blur-xl transition-all duration-300 hover:-translate-y-2 hover:border-blue-500 hover:text-blue-400"
  >
    <FaEnvelope />
  </a>
          </div>
        </motion.div>

        {/* RIGHT */}
        <motion.div
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
          className="relative flex justify-center"
        >
          {/* Glow */}
          <div className="absolute h-[420px] w-[320px] rounded-[40px] bg-gradient-to-r from-blue-500 via-cyan-500 to-purple-500 opacity-30 blur-3xl" />

          {/* Card */}
          <div className="relative rounded-[40px] border border-white/10 bg-white/5 p-6 backdrop-blur-2xl">
            <img
              src="/images/myResumePic.png"
              alt="Profile"
              className="h-[430px] w-[320px] rounded-[30px] object-cover"
            />

            <div className="mt-6">
              <h2 className="text-2xl font-bold">Henesty</h2>

              <p className="mt-2 text-slate-400">
                Frontend Developer · UI Designer
              </p>
            </div>
          </div>

          {/* Floating Badges */}
          <motion.div
            animate={{ y: [0, -15, 0] }}
            transition={{
              repeat: Infinity,
              duration: 4,
            }}
            className="absolute left-0 top-10 rounded-xl border border-white/10 bg-white/10 px-4 py-3 backdrop-blur-xl"
          >
            ⚛ React
          </motion.div>

          <motion.div
            animate={{ y: [0, 18, 0] }}
            transition={{
              repeat: Infinity,
              duration: 5,
            }}
            className="absolute right-0 top-24 rounded-xl border border-white/10 bg-white/10 px-4 py-3 backdrop-blur-xl"
          >
            🔥 Firebase
          </motion.div>

          <motion.div
            animate={{ y: [0, -12, 0] }}
            transition={{
              repeat: Infinity,
              duration: 4.5,
            }}
            className="absolute bottom-16 left-2 rounded-xl border border-white/10 bg-white/10 px-4 py-3 backdrop-blur-xl"
          >
            🎨 Figma
          </motion.div>

          <motion.div
            animate={{ y: [0, 14, 0] }}
            transition={{
              repeat: Infinity,
              duration: 4.7,
            }}
            className="absolute bottom-8 right-5 rounded-xl border border-white/10 bg-white/10 px-4 py-3 backdrop-blur-xl"
          >
            📱 Flutter
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}