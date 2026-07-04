import { motion } from "framer-motion";
import {
  FaHtml5,
  FaCss3Alt,
  FaJs,
  FaReact,
  FaGithub,
  FaGitAlt,
  FaFigma,
} from "react-icons/fa";

import {
  SiTailwindcss,
  SiFirebase,
  SiFlutter,
} from "react-icons/si";

const skills = [
  {
    name: "HTML",
    icon: <FaHtml5 />,
    level: 95,
  },
  {
    name: "CSS",
    icon: <FaCss3Alt />,
    level: 90,
  },
  {
    name: "JavaScript",
    icon: <FaJs />,
    level: 88,
  },
  {
    name: "React",
    icon: <FaReact />,
    level: 85,
  },
  {
    name: "Tailwind CSS",
    icon: <SiTailwindcss />,
    level: 90,
  },
  {
    name: "Flutter",
    icon: <SiFlutter />,
    level: 80,
  },
  {
    name: "Firebase",
    icon: <SiFirebase />,
    level: 75,
  },
  {
    name: "Git",
    icon: <FaGitAlt />,
    level: 85,
  },
  {
    name: "GitHub",
    icon: <FaGithub />,
    level: 90,
  },
  {
    name: "Figma",
    icon: <FaFigma />,
    level: 80,
  },
];

export default function Skills() {
  return (
    <section
      id="skills"
      className="bg-slate-950 py-28 px-6 text-white"
    >
      <div className="mx-auto max-w-7xl">

        <div className="text-center">
          <p className="font-semibold uppercase tracking-[0.3em] text-blue-400">
            Skills
          </p>

          <h2 className="mt-4 text-5xl font-black">
            Tech
            <span className="block bg-gradient-to-r from-blue-400 via-cyan-400 to-purple-500 bg-clip-text text-transparent">
              Stack
            </span>
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-slate-400">
            Technologies and tools I use to build responsive,
            modern, and scalable applications.
          </p>
        </div>

        <div className="mt-20 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {skills.map((skill, index) => (
            <motion.div
              key={skill.name}
              initial={{
                opacity: 0,
                y: 40,
              }}
              whileInView={{
                opacity: 1,
                y: 0,
              }}
              viewport={{ once: true }}
              transition={{
                duration: 0.5,
                delay: index * 0.08,
              }}
              whileHover={{
                y: -8,
                scale: 1.02,
              }}
              className="rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl transition"
            >
              <div className="flex items-center gap-4">
                <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-500/10 text-3xl text-blue-400">
                  {skill.icon}
                </div>

                <div className="flex-1">
                  <div className="flex justify-between">
                    <h3 className="font-semibold">
                      {skill.name}
                    </h3>

                    <span className="text-blue-400">
                      {skill.level}%
                    </span>
                  </div>

                  <div className="mt-3 h-2 overflow-hidden rounded-full bg-slate-700">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{
                        width: `${skill.level}%`,
                      }}
                      viewport={{ once: true }}
                      transition={{
                        duration: 1,
                      }}
                      className="h-full rounded-full bg-gradient-to-r from-blue-500 to-cyan-400"
                    />
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}