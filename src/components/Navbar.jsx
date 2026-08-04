import { useState, useEffect } from "react";
import { Link } from "react-scroll";
import { HiMenu, HiX } from "react-icons/hi";

const Navbar = () => {
  const [nav, setNav] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const links = [
    "home",
    "about",
    "skills",
    "projects",
    "experience",
    "contact",
  ];

  return (
    <nav
      className={`fixed w-full z-50 transition-all duration-300 ${
        scrolled
          ? "bg-slate-900/80 backdrop-blur-md shadow-lg"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 h-20 flex justify-between items-center">

        <h1 className="text-3xl font-bold text-blue-400 cursor-pointer">
          Prabin.
        </h1>

        <ul className="hidden md:flex gap-8 text-gray-300">
          {links.map((link) => (
            <li key={link}>
              <Link
                to={link}
                smooth={true}
                duration={500}
                className="capitalize cursor-pointer hover:text-blue-400 transition"
              >
                {link}
              </Link>
            </li>
          ))}
        </ul>

        <button
          onClick={() => setNav(!nav)}
          className="md:hidden text-3xl"
        >
          {nav ? <HiX /> : <HiMenu />}
        </button>
      </div>

      {nav && (
        <div className="md:hidden bg-slate-900 text-center py-6">
          {links.map((link) => (
            <Link
              key={link}
              to={link}
              smooth={true}
              duration={500}
              onClick={() => setNav(false)}
              className="block py-3 capitalize text-lg hover:text-blue-400 cursor-pointer"
            >
              {link}
            </Link>
          ))}
        </div>
      )}
    </nav>
  );
};

export default Navbar;