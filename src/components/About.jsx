import { motion } from "framer-motion";

const About = () => {
  return (
    <section
      id="about"
      className="bg-[#111827] text-white py-24"
    >
      <div className="max-w-6xl mx-auto px-6">

        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-4xl font-bold text-center"
        >
          About <span className="text-blue-400">Me</span>
        </motion.h2>

        <div className="grid md:grid-cols-2 gap-14 items-center mt-16">

          <motion.div
  initial={{ opacity: 0, x: -60 }}
  whileInView={{ opacity: 1, x: 0 }}
  transition={{ duration: 0.8 }}
  className="flex justify-center"
>
  <img
    src="/Profile.png"
    alt="Prabin"
    className="w-72 md:w-80 rounded-2xl shadow-2xl"
  />
</motion.div>

          <motion.div
            initial={{ opacity: 0, x: 60 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >

            <h3 className="text-3xl font-bold mb-6">
              Software Engineer
            </h3>

            <p className="text-gray-300 leading-8 mb-5">
              I'm a Computer Science graduate passionate about
              building scalable applications and solving
              real-world problems through software.
            </p>

            <p className="text-gray-300 leading-8 mb-5">
              I have hands-on experience with Java, Spring Boot,
              React, SQL, PostgreSQL, and REST APIs through
              academic projects and internships.
            </p>

            <p className="text-gray-300 leading-8">
              I'm currently looking for Software Engineer
              opportunities where I can contribute, learn from
              experienced developers, and continue building
              impactful applications.
            </p>

          </motion.div>

        </div>

      </div>
    </section>
  );
};

export default About;