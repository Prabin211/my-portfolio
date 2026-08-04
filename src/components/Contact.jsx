import { motion } from "framer-motion";
import {
  FaEnvelope,
  FaPhone,
  FaMapMarkerAlt,
  FaGithub,
  FaLinkedin,
} from "react-icons/fa";

import { contact } from "../data/portfolio";

const Contact = () => {
  return (
    <section
      id="contact"
      className="bg-[#0B1120] py-24 text-white"
    >
      <div className="max-w-7xl mx-auto px-6">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl font-bold text-center">
            Get In <span className="text-blue-400">Touch</span>
          </h2>

          <p className="text-center text-gray-400 mt-4 mb-16 max-w-2xl mx-auto">
            I'm always open to discussing new opportunities, collaborations,
            or simply connecting with fellow developers.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12">

          {/* Left */}
          <motion.div
            initial={{ opacity: 0, x: -60 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="space-y-6"
          >

            <div className="flex items-center gap-4">
              <FaEnvelope className="text-blue-400 text-2xl" />
              <div>
                <h3 className="font-semibold">Email</h3>
                <p className="text-gray-400">{contact.email}</p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <FaPhone className="text-blue-400 text-2xl" />
              <div>
                <h3 className="font-semibold">Phone</h3>
                <p className="text-gray-400">{contact.phone}</p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <FaMapMarkerAlt className="text-blue-400 text-2xl" />
              <div>
                <h3 className="font-semibold">Location</h3>
                <p className="text-gray-400">{contact.location}</p>
              </div>
            </div>

            <div className="flex gap-6 pt-6">

              <a
                href={contact.github}
                target="_blank"
                rel="noreferrer"
                className="text-3xl hover:text-blue-400 transition"
              >
                <FaGithub />
              </a>

              <a
                href={contact.linkedin}
                target="_blank"
                rel="noreferrer"
                className="text-3xl hover:text-blue-400 transition"
              >
                <FaLinkedin />
              </a>

            </div>

          </motion.div>
          {/* Right */}
            <motion.div
              initial={{ opacity: 0, x: 60 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="bg-[#111827] border border-gray-800 rounded-2xl p-10 flex flex-col justify-center"
            >
              <h3 className="text-3xl font-bold mb-6">
                Let's Connect
              </h3>

              <p className="text-gray-400 leading-8 mb-8">
                I'm currently open to Software Engineer, Backend Developer,
                and Full Stack Developer opportunities. Whether you have a
                role, project, or just want to connect, feel free to reach
                out through email or LinkedIn.
              </p>

              <a
                href={`mailto:${contact.email}`}
                className="inline-flex items-center justify-center bg-blue-500 hover:bg-blue-600 px-6 py-4 rounded-lg font-semibold transition w-fit"
              >
                Email Me
              </a>
            </motion.div>

        </div>

      </div>
    </section>
  );
};

export default Contact;