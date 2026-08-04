import { motion } from "framer-motion";
import {
  FaGraduationCap,
  FaCertificate,
  FaTrophy,
  FaDownload,
} from "react-icons/fa";

import { resume } from "../data/portfolio";

const cards = [
  {
    icon: FaGraduationCap,
    title: "Education",
    content: (
      <>
        <p className="font-semibold">{resume.education.degree}</p>
        <p>{resume.education.branch}</p>
        <p>{resume.education.college}</p>
        <p className="text-blue-400 mt-2">
          {resume.education.year}
        </p>
      </>
    ),
  },

  {
    icon: FaCertificate,
    title: "Certifications",
    content: (
      <ul className="space-y-2">
        {resume.certifications.map((item) => (
          <li key={item}>• {item}</li>
        ))}
      </ul>
    ),
  },

  {
    icon: FaTrophy,
    title: "Achievements",
    content: (
      <ul className="space-y-2">
        {resume.achievements.map((item) => (
          <li key={item}>• {item}</li>
        ))}
      </ul>
    ),
  },

  {
    icon: FaDownload,
    title: "Resume",
    content: (
      <a
        href={resume.resumeLink}
        download
        className="inline-block mt-4 bg-blue-500 hover:bg-blue-600 px-5 py-3 rounded-lg transition"
      >
        Download Resume
      </a>
    ),
  },
];

const Resume = () => {
  return (
    <section
      id="resume"
      className="bg-[#111827] py-24 text-white"
    >
      <div className="max-w-7xl mx-auto px-6">

        <h2 className="text-4xl font-bold text-center mb-16">
          My <span className="text-blue-400">Resume</span>
        </h2>

        <div className="grid md:grid-cols-2 gap-8">

          {cards.map((card, index) => {
            const Icon = card.icon;

            return (
              <motion.div
                key={index}
                whileHover={{
                  y: -8,
                  scale: 1.03,
                }}
                className="bg-[#0B1120] border border-gray-800 hover:border-blue-500 rounded-2xl p-8 transition"
              >

                <Icon className="text-4xl text-blue-400 mb-6" />

                <h3 className="text-2xl font-bold mb-6">
                  {card.title}
                </h3>

                <div className="text-gray-300 leading-7">
                  {card.content}
                </div>

              </motion.div>
            );
          })}

        </div>

      </div>
    </section>
  );
};

export default Resume;