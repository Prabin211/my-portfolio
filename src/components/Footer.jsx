import { FaArrowUp } from "react-icons/fa";
import { Link } from "react-scroll";
import { footer } from "../data/portfolio";

const Footer = () => {
  return (
    <footer className="bg-[#111827] border-t border-gray-800 py-10">
      <div className="max-w-7xl mx-auto px-6">

        <div className="flex flex-col md:flex-row items-center justify-between gap-6">

          <div>
            <h2 className="text-2xl font-bold text-white">
              {footer.name}
            </h2>

            <p className="text-gray-400 mt-2">
              {footer.quote}
            </p>
          </div>

          <Link
            to="home"
            smooth={true}
            duration={500}
            className="cursor-pointer bg-blue-500 hover:bg-blue-600 p-4 rounded-full transition"
          >
            <FaArrowUp className="text-white" />
          </Link>

        </div>

        <div className="mt-8 text-center text-gray-500 text-sm">
          © {footer.year} {footer.name}. All Rights Reserved.
        </div>

      </div>
    </footer>
  );
};

export default Footer;