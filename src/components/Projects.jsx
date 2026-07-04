import { motion } from "framer-motion";
import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";

const projects = [
  {
    title: "Golden Lion Hotel Reservation System",
    description:
      "A modern hotel reservation system with online booking, room management, and admin dashboard.",
    image: "/images/GoldenLion.png",
    tech: ["Figma"],
  },
  {
    title: "AniMill",
    description:
      "An Augmented Reality educational application designed to improve modular learning experiences.",
    image: "/images/AniMill.png",
    tech: ["Flutter", "Dart", "PHP" ,"MySQL"],
    github: "#",
  },
  {
    title: "Digital Portfolio",
    description:
      "A premium developer portfolio built using React, Tailwind CSS, and Framer Motion.",
    image: "/images/Portfolio.png",
    tech: ["React", "Tailwind", "Framer Motion"],
    github: "#",
  },
   {
    title: "Snackhub",
    description:
      "A premium developer portfolio built using React, Tailwind CSS, and Framer Motion.",
    image: "/images/SnackHub.png",
    tech: ["Bootsrap", "PHP", "MySQL", "JavaScript"],
  },
];

export default function Projects() {
  return (
    <section id="projects" className="bg-slate-900 py-28 px-6 text-white">
      <div className="mx-auto max-w-7xl">
        <div className="text-center">
          <p className="uppercase tracking-[0.3em] text-blue-400 font-semibold">
            Projects
          </p>

          <h2 className="mt-4 text-5xl font-black">
            Featured
            <span className="block bg-gradient-to-r from-blue-400 via-cyan-400 to-purple-500 bg-clip-text text-transparent">
              Projects
            </span>
          </h2>
        </div>

        <div className="mt-20 grid gap-8 lg:grid-cols-3">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.15 }}
              viewport={{ once: true }}
              whileHover={{ y: -10 }}
              className="overflow-hidden rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl"
            >
              <img
                src={project.image}
                alt={project.title}
                className="h-56 w-full object-cover"
              />

              <div className="p-6">
                <h3 className="text-2xl font-bold">
                  {project.title}
                </h3>

                <p className="mt-4 text-slate-400">
                  {project.description}
                </p>

                <div className="mt-6 flex flex-wrap gap-2">
                  {project.tech.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full bg-blue-500/10 px-3 py-1 text-sm text-blue-400"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="mt-8 flex gap-4">
                  <a
                    href={project.github}
                    className="flex items-center gap-2 rounded-xl bg-slate-800 px-4 py-3 transition hover:bg-slate-700"
                  >
                    <FaGithub />
                    GitHub
                  </a>

                  <a
                    href={project.demo}
                    className="flex items-center gap-2 rounded-xl bg-blue-600 px-4 py-3 transition hover:bg-blue-500"
                  >
                    <FaExternalLinkAlt />
                    Live Demo
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}