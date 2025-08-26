import {
    faArrowUpRightFromSquare,
    faCalendar,
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faGithub } from "@fortawesome/free-brands-svg-icons";
import React from "react";
import { motion } from "framer-motion";

export default function Projects({ projects }) {
    return (
        <section id="projects" className="w-full mt-3">
            <div className="flex flex-col w-full items-center justify-center">
                <h2 className="text-3xl md:text-section font-bold text-blue-500 mb-4">
                    Projects
                </h2>
                <p className="text-center text-lg max-w-2xl mx-auto">
                    A collection of my projects showcasing my skills in web
                    development
                </p>

                <div className="projects w-[80%] grid grid-cols-1 md:grid-cols-2 gap-6 mt-6 py-5">
                    {projects?.length > 0 ? (
                        projects.map((work, id) => (
                            <motion.div
                                key={id}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.5, delay: id * 0.1 }}
                                whileHover={{ scale: 1.03 }}
                                className="bg-[#131620] rounded-lg shadow-lg hover:shadow-blue-500/50 transition-shadow duration-300 border border-gray-400 border-opacity-20 p-5 flex flex-col gap-4"
                            >
                                <div className="flex justify-between items-center">
                                    <h2 className="font-bold text-lg text-transparent bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text">
                                        {work.name}
                                    </h2>
                                    <div className="flex gap-3 text-xl">
                                        <motion.a
                                            whileHover={{ scale: 1.2 }}
                                            href={work.link}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="text-blue-400 hover:text-blue-200 transition"
                                        >
                                            <FontAwesomeIcon
                                                icon={faArrowUpRightFromSquare}
                                            />
                                        </motion.a>
                                        {work.github && (
                                            <motion.a
                                                whileHover={{ scale: 1.2 }}
                                                href={work.github}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="text-gray-400 hover:text-white transition"
                                            >
                                                <FontAwesomeIcon
                                                    icon={faGithub}
                                                />
                                            </motion.a>
                                        )}
                                    </div>
                                </div>

                                <p className="text-gray-400">
                                    {work.description}
                                </p>

                                <motion.div
                                    className="technologies flex flex-wrap gap-2"
                                    initial={{ opacity: 0 }}
                                    whileInView={{ opacity: 1 }}
                                    transition={{ duration: 0.5, delay: 0.3 }}
                                >
                                    {work.technologies.map((tech) => (
                                        <motion.span
                                            key={tech.id}
                                            whileHover={{ scale: 1.1 }}
                                            className="bg-blue-700 bg-opacity-40 text-blue-200 px-3 py-1 text-sm rounded-lg"
                                        >
                                            {tech.name}
                                        </motion.span>
                                    ))}
                                </motion.div>

                                <div className="flex justify-between items-center text-sm text-gray-400 mt-2">
                                    <p className="flex items-center gap-2">
                                        <FontAwesomeIcon icon={faCalendar} />{" "}
                                        {work.date}
                                    </p>
                                    <span
                                        className={`px-2 py-1 rounded-lg text-xs font-semibold ${
                                            work.status
                                                ? "bg-green-700 bg-opacity-40 text-green-400"
                                                : "bg-yellow-700 bg-opacity-40 text-yellow-400"
                                        }`}
                                    >
                                        {work.status ? "Completed" : "Ongoing"}
                                    </span>
                                </div>
                            </motion.div>
                        ))
                    ) : (
                        <div className="w-full text-center text-gray-500">
                            <p>No Project Available</p>
                        </div>
                    )}
                </div>
            </div>
        </section>
    );
}
