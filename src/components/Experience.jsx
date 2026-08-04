import { motion } from "framer-motion";
import { FaBriefcase } from "react-icons/fa";
import { experience } from "../data/portfolio";

const Experience = () => {
  return (
    <section
      id="experience"
      className="bg-[#0B1120] py-24 text-white"
    >
      <div className="max-w-6xl mx-auto px-6">

        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl font-bold text-center mb-4">
            Work <span className="text-blue-400">Experience</span>
          </h2>

          <p className="text-center text-gray-400 max-w-2xl mx-auto mb-16">
            My internship experiences where I contributed to backend development,
            AI systems, REST APIs, and performance optimization.
          </p>
        </motion.div>

        {/* Experience Cards */}
        <div className="space-y-8">

          {experience.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: index % 2 === 0 ? -60 : 60 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              whileHover={{
                scale: 1.02,
                y: -5,
              }}
              className="bg-[#111827] border border-gray-800 rounded-2xl p-8 hover:border-blue-500 transition-all duration-300"
            >
              <div className="flex gap-6">

                {/* Icon */}
                <div className="flex-shrink-0">
                  <div className="w-16 h-16 rounded-full bg-blue-500/20 flex items-center justify-center">
                    <FaBriefcase className="text-blue-400 text-2xl" />
                  </div>
                </div>

                {/* Content */}
                <div className="flex-1">

                  <h3 className="text-2xl font-bold">
                    {item.role}
                  </h3>

                  <p className="text-blue-400 mt-1 font-medium">
                    {item.company}
                    <span className="text-gray-400 font-normal">
                      {" "}• {item.location}
                    </span>
                  </p>

                  <p className="text-gray-500 text-sm mt-2">
                    {item.duration}
                  </p>

                  <ul className="mt-6 space-y-3 text-gray-300 list-disc list-inside leading-7">
                    {item.description.map((point, idx) => (
                      <li key={idx}>{point}</li>
                    ))}
                  </ul>

                </div>

              </div>
            </motion.div>
          ))}

        </div>

      </div>
    </section>
  );
};

export default Experience;