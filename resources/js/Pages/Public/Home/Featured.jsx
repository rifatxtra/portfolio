import { faArrowUpRightFromSquare, faCalendar } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { Link } from "@inertiajs/react";
import React from "react";
import { motion } from "framer-motion";

export default function Featured({ featureWorks }) {
    // Animation variants
    const cardVariants = {
        hidden: { opacity: 0, y: 30 },
        visible: { 
            opacity: 1, 
            y: 0, 
            transition: { duration: 0.6, ease: "easeOut" } 
        },
    };

    return (
        <section id="featured" className="w-full mt-3">
            <div className="flex flex-col w-full items-center justify-center">
                <h2 className="text-3xl md:text-section font-bold text-blue-500 mb-4">
                    Featured Works
                </h2>
                <p className="text-center text-lg max-w-2xl mx-auto">
                    A collection of my recent work showcasing various
                    technologies and solutions
                </p>
                <div className="projects w-[80%] grid grid-cols-1 md:grid-cols-2 gap-4 mt-6 py-5">
                    {featureWorks?.length > 0 ? (
                        featureWorks.map((work, id) => (
                            <motion.div
                                key={id}
                                className="project-card relative bg-[#131620] rounded-lg shadow-lg hover:shadow-blue-500/50 transition-shadow duration-300 border border-gray-400 border-opacity-20"
                                initial="hidden"
                                whileInView="visible"
                                viewport={{ once: false, amount: 0.3 }}
                                variants={cardVariants}
                            >
                                <p
                                    className={`text-[16px] absolute right-0 p-1 rounded-lg top-5 ${
                                        work.status
                                            ? "bg-green-700 bg-opacity-40 text-green-400"
                                            : "bg-yellow-700 bg-opacity-40 text-yellow-400"
                                    }`}
                                >
                                    {work.status ? "Completed" : "Ongoing"}
                                </p>
                                <img
                                    src={`/storage/featured/${work.image}`}
                                    alt={work.name}
                                    className="w-full h-50 mt-1"
                                />
                                <div className="p-4 gap-3 flex flex-col">
                                    <div className="w-full flex flex-col md:flex-row justify-between items-center mt-2">
                                        <h2 className="w-[60%] font-bold text-transparent bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text">
                                            {work.name}
                                        </h2>
                                        <p className="w-[40%] text-gray-400 flex items-center gap-1">
                                            <FontAwesomeIcon icon={faCalendar}/> {work.date}
                                        </p>
                                    </div>
                                    <p className="text-gray-400">{work.description}</p>
                                    <div className="technologies flex flex-wrap gap-2 mt-2">
                                        {work.technologies.map((tech) => (
                                            <span
                                                key={tech.id}
                                                className="bg-blue-700 bg-opacity-40 text-blue-200 p-2 text-sm rounded-lg"
                                            >
                                                {tech.name}
                                            </span>
                                        ))}
                                    </div>
                                    <a
                                        href={work.link}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="text-white bg-gradient-to-r from-blue-700 to-purple-700 p-2 w-max mt-3 rounded-lg hover:scale-105 flex items-center gap-1 transition-transform duration-300"
                                    >
                                        <FontAwesomeIcon
                                            icon={faArrowUpRightFromSquare}
                                        />{" "}
                                        Live Preview
                                    </a>
                                </div>
                            </motion.div>
                        ))
                    ) : (
                        <p className="text-center">No Feature Work Available</p>
                    )}
                </div>
            </div>
        </section>
    );
}
