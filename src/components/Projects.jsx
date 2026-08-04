import { useState } from "react";
import { motion } from "framer-motion";
import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";
import { projects } from "../data/portfolio";

const Projects = () => {
  const [showAll, setShowAll] = useState(false);

  const visibleProjects = showAll ? projects : projects.slice(0, 3);

  return (
    <section
      id="projects"
      className="bg-[#111827] py-24 text-white"
    >
      <div className="max-w-7xl mx-auto px-6">

        <h2 className="text-4xl font-bold text-center mb-16">
          My <span className="text-blue-400">Projects</span>
        </h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

          {visibleProjects.map((project) => {
            const Icon = project.icon;

            return (
              <motion.div
                whileHover={{
                  y: -10,
                  scale: 1.03,
                }}
                transition={{ duration: 0.3 }}
                key={project.title}
                className="bg-[#0B1120] border border-gray-800 rounded-2xl p-8 hover:border-blue-500 transition"
              >

                <div className="w-16 h-16 rounded-full bg-blue-500/20 flex items-center justify-center mb-6">

                  <Icon className="text-3xl text-blue-400" />

                </div>

                <h3 className="text-2xl font-bold mb-4">
                  {project.title}
                </h3>

                <p className="text-gray-400 mb-6">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2 mb-8">

                  {project.tech.map((tech) => (
                    <span
                      key={tech}
                      className="bg-slate-800 px-3 py-1 rounded-full text-sm"
                    >
                      {tech}
                    </span>
                  ))}

                </div>

                <div className="flex gap-4">

                  <a
                    href={project.github}
                    className="flex items-center gap-2 text-blue-400 hover:text-white"
                  >
                    <FaGithub />
                    GitHub
                  </a>

                  <a
                    href={project.demo}
                    className="flex items-center gap-2 text-blue-400 hover:text-white"
                  >
                    <FaExternalLinkAlt />
                    Demo
                  </a>

                </div>

              </motion.div>
            );
          })}

        </div>

        {projects.length > 3 && (
          <div className="text-center mt-12">

            <button
              onClick={() => setShowAll(!showAll)}
              className="bg-blue-500 hover:bg-blue-600 px-8 py-3 rounded-lg font-semibold transition"
            >
              {showAll ? "Show Less" : "Load More"}
            </button>

          </div>
        )}

      </div>
    </section>
  );
};

export default Projects;