import { motion } from "framer-motion";
import { skills } from "../data/portfolio";

const Skills = () => {
  return (
    <section
      id="skills"
      className="bg-[#0B1120] text-white py-24"
    >
      <div className="max-w-7xl mx-auto px-6">

        <h2 className="text-4xl font-bold text-center mb-16">
          My <span className="text-blue-400">Skills</span>
        </h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

          {skills.map((skill, index) => (
            <motion.div
              key={index}
              whileHover={{
                scale: 1.05,
              }}
              transition={{
                duration: 0.3,
              }}
              className="bg-[#111827] rounded-2xl p-8 border border-gray-800 hover:border-blue-500 transition"
            >
              <h3 className="text-2xl font-semibold text-blue-400 mb-6">
                {skill.title}
              </h3>

              <div className="flex flex-wrap gap-3">

                {skill.items.map((item) => (
                  <span
                    key={item}
                    className="bg-slate-800 px-4 py-2 rounded-full text-sm hover:bg-blue-500 transition"
                  >
                    {item}
                  </span>
                ))}

              </div>

            </motion.div>
          ))}

        </div>

      </div>
    </section>
  );
};

export default Skills;