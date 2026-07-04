import { motion } from "framer-motion";
import { FaCode, FaLaptopCode, FaPalette, FaRocket } from "react-icons/fa";

const cards = [
  {
    icon: <FaCode />,
    title: "Frontend",
    desc: "Building responsive and modern web applications.",
  },
  {
    icon: <FaPalette />,
    title: "UI / UX",
    desc: "Designing clean, user-friendly interfaces.",
  },
  {
    icon: <FaLaptopCode />,
    title: "Flutter",
    desc: "Creating cross-platform mobile applications.",
  },
  {
    icon: <FaRocket />,
    title: "Always Learning",
    desc: "Continuously improving through real-world projects.",
  },
];

export default function About() {
  return (
    <section
      id="about"
      className="bg-slate-950 px-6 py-28 text-white"
    >
      <div className="mx-auto max-w-7xl">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: .7 }}
          className="mx-auto max-w-3xl text-center"
        >
          <p className="font-semibold uppercase tracking-[0.3em] text-blue-400">
            About Me
          </p>

          <h2 className="mt-5 text-5xl font-black">
            More Than Just
            <span className="block bg-gradient-to-r from-blue-400 via-cyan-400 to-purple-500 bg-clip-text text-transparent">
              Writing Code
            </span>
          </h2>

          <p className="mt-8 text-lg leading-8 text-slate-400">
            I'm an BS Information Technology passionate about developing
            websites and applications that combine functionality with beautiful
            design. I enjoy solving problems, learning new technologies, and
            building projects that make a real impact.
          </p>
        </motion.div>

        {/* Stats */}
        <div className="mt-20 grid gap-6 md:grid-cols-3">
          {[
            ["3+", "Projects"],
            ["5+", "Technologies"],
            ["100%", "Dedication"],
          ].map(([value, label]) => (
            <div
              key={label}
              className="rounded-3xl border border-white/10 bg-white/5 p-8 text-center backdrop-blur-xl transition hover:-translate-y-2 hover:border-blue-500"
            >
              <h3 className="text-5xl font-black text-blue-400">{value}</h3>
              <p className="mt-3 text-slate-400">{label}</p>
            </div>
          ))}
        </div>

        {/* Cards */}
        <div className="mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {cards.map((card, index) => (
            <motion.div
              key={card.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -10 }}
              className="rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur-xl"
            >
              <div className="mb-5 text-4xl text-blue-400">
                {card.icon}
              </div>

              <h3 className="text-xl font-bold">
                {card.title}
              </h3>

              <p className="mt-4 text-slate-400">
                {card.desc}
              </p>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}