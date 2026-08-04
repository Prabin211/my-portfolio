import { TypeAnimation } from "react-type-animation";
import { FaGithub, FaLinkedin, FaDownload } from "react-icons/fa";
import { Link } from "react-scroll";
import { motion } from "framer-motion";

const Hero = () => {
  return (
    <section
      id="home"
      className="min-h-screen flex items-center bg-[#0B1120] text-white"
    >
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-14 items-center">

        {/* Left Side */}
        <motion.div
          initial={{ opacity: 0, x: -70 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <p className="text-blue-400 text-lg mb-3">
            Hello, I'm
          </p>

          <h1 className="text-5xl md:text-7xl font-extrabold leading-tight">
            Prabin
            <br />
            <span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
              Dewan
            </span>
          </h1>

          <div className="text-2xl md:text-3xl mt-6 font-semibold text-gray-300 h-10">
            <TypeAnimation
              sequence={[
                "Software Engineer",
                2000,
                "Java Developer",
                2000,
                "Full Stack Developer",
                2000,
                "Spring Boot Developer",
                2000,
              ]}
              speed={50}
              repeat={Infinity}
            />
          </div>

          <p className="text-gray-400 mt-8 max-w-xl leading-8">
            Computer Science graduate passionate about building scalable
            backend systems and modern web applications using Java,
            Spring Boot, React and PostgreSQL.
          </p>

          {/* Buttons */}
          <div className="flex flex-wrap gap-5 mt-10">

            {/* Resume Button */}
            <a
              href="/resume.pdf"
              download
              className="bg-blue-500 hover:bg-blue-600 px-6 py-3 rounded-lg font-semibold flex items-center gap-2 transition duration-300"
            >
              <FaDownload />
              Download Resume
            </a>

            {/* View Projects Button */}
            <Link
              to="projects"
              smooth={true}
              duration={500}
              offset={-70}
              className="cursor-pointer border border-blue-500 hover:bg-blue-500 px-6 py-3 rounded-lg font-semibold transition duration-300"
            >
              View Projects
            </Link>

          </div>

          {/* Social Icons */}
          <div className="flex gap-6 mt-10 text-3xl">

            <a
              href="https://github.com/Prabin211"
              target="_blank"
              rel="noreferrer"
            >
              <FaGithub className="hover:text-blue-400 hover:scale-110 transition" />
            </a>

            <a
              href="https://www.linkedin.com/in/prabin-dewan/"
              target="_blank"
              rel="noreferrer"
            >
              <FaLinkedin className="hover:text-blue-400 hover:scale-110 transition" />
            </a>

          </div>
        </motion.div>

        {/* Right Side */}
        <motion.div
          initial={{ opacity: 0, x: 70 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="flex justify-center"
        >
          <div className="relative">

            {/* Background Glow */}
            <div className="absolute inset-0 rounded-full bg-blue-500 blur-[90px] opacity-25 animate-pulse"></div>

            {/* Profile Image */}
            <img
              src="/Profile.png"
              alt="Prabin Dewan"
              className="relative w-80 md:w-96 rounded-full border-4 border-blue-500 shadow-[0_0_40px_rgba(59,130,246,0.4)]"
            />
          </div>
        </motion.div>

      </div>
    </section>
  );
};

export default Hero;