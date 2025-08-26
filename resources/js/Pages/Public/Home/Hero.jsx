import { faGithub, faLinkedin } from "@fortawesome/free-brands-svg-icons";
import { faEnvelope } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { motion } from "framer-motion";
import React from "react";

export default function Hero() {
  const scrollToMyWork = () => {
    const section = document.querySelector("#featured");
    if (section) section.scrollIntoView({ behavior: "smooth" });
  };

  const scrollToContact = () => {
    const section = document.querySelector("#contact");
    if (section) section.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="w-full min-h-screen flex flex-col items-center justify-center text-center text-white">
      
      {/* Name & Title */}
      <motion.p
        initial={{ opacity: 0, y: -20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false }}
        transition={{ duration: 0.5 }}
        className="text-lg md:text-xl mb-2 text-gray-300"
      >
        Hello, I'm
      </motion.p>

      <motion.h1
        initial={{ opacity: 0, y: -40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false }}
        transition={{ duration: 0.6 }}
        className="text-4xl md:text-6xl font-bold text-purple-500 mb-2"
      >
        Md. Rashedul Islam
      </motion.h1>

      <motion.h2
        initial={{ opacity: 0, y: -30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false }}
        transition={{ duration: 0.7 }}
        className="text-2xl md:text-3xl text-blue-400 mb-4"
      >
        Full Stack Developer
      </motion.h2>

      <motion.p
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: false }}
        transition={{ duration: 0.8 }}
        className="max-w-xl text-gray-300 mb-6"
      >
        Specialized in Laravel, React.js, Inertia.js, .NET and Wordpress. Building secure,
        scalable, and responsive web applications with clean, efficient code.
      </motion.p>

      {/* Buttons */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false }}
        transition={{ duration: 0.9 }}
        className="flex flex-col md:flex-row gap-4 mb-6"
      >
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={scrollToMyWork}
          className="rounded-md bg-gradient-to-r from-blue-500 to-purple-500 px-6 py-3 text-white font-semibold shadow-lg hover:shadow-xl transition-all duration-300"
        >
          View My Work
        </motion.button>

        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={scrollToContact}
          className="rounded-md border border-blue-500 px-6 py-3 text-blue-400 font-semibold hover:bg-blue-500 hover:text-white transition-all duration-300"
        >
          Contact Me
        </motion.button>
      </motion.div>

      {/* Social Icons */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false }}
        transition={{ duration: 1 }}
        className="flex gap-6 text-2xl text-gray-300"
      >
        <FontAwesomeIcon
          icon={faGithub}
          className="hover:text-white cursor-pointer transition-colors duration-300"
          onClick={() => window.open("https://github.com/rifatxtra", "_blank")}
        />
        <FontAwesomeIcon
          icon={faLinkedin}
          className="hover:text-white cursor-pointer transition-colors duration-300"
          onClick={() => window.open("https://www.linkedin.com/in/rifatxtra/", "_blank")}
        />
        <FontAwesomeIcon
          icon={faEnvelope}
          className="hover:text-white cursor-pointer transition-colors duration-300"
          onClick={() => window.location.href = "mailto:youremail@example.com"}
        />
      </motion.div>
    </div>
  );
}
