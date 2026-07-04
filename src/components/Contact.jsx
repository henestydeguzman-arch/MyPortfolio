import { motion } from "framer-motion";
import {
  FaEnvelope,
  FaGithub,
  FaLinkedin,
  FaFacebook,
} from "react-icons/fa";

export default function Contact() {
  return (
    <section
      id="contact"
      className="bg-slate-950 py-28 px-6 text-white"
    >
      <div className="mx-auto max-w-5xl text-center">

        <p className="uppercase tracking-[0.3em] text-blue-400 font-semibold">
          Contact
        </p>

        <h2 className="mt-4 text-5xl font-black">
          Let's Build Something
          <span className="block bg-gradient-to-r from-blue-400 via-cyan-400 to-purple-500 bg-clip-text text-transparent">
            Amazing Together
          </span>
        </h2>

        <p className="mx-auto mt-8 max-w-2xl text-lg text-slate-400">
          I'm always open to internships, freelance work, collaborations,
          and exciting opportunities.
        </p>

        <motion.a
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          href="mailto:your@email.com"
          className="mt-10 inline-block rounded-xl bg-blue-600 px-8 py-4 font-semibold transition hover:bg-blue-500"
        >
          Send Me an Email
        </motion.a>

        <div className="mt-12 flex justify-center gap-6 text-3xl">
          <a href="#" className="transition hover:text-blue-400">
            <FaGithub />
          </a>

          <a href="#" className="transition hover:text-blue-400">
            <FaLinkedin />
          </a>

          <a href="#" className="transition hover:text-blue-400">
            <FaFacebook />
          </a>

          <a href="mailto:your@email.com" className="transition hover:text-blue-400">
            <FaEnvelope />
          </a>
        </div>
      </div>
    </section>
  );
}