import { faAward, faCalendar, faLocationDot, faPhone } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import React from "react";
import { motion } from "framer-motion";

export default function About() {
    const slideLeft = {
        hidden: { opacity: 0, x: -100 },
        visible: { opacity: 1, x: 0, transition: { duration: 0.6, ease: "easeOut" } },
    };

    const slideRight = {
        hidden: { opacity: 0, x: 100 },
        visible: { opacity: 1, x: 0, transition: { duration: 0.6, ease: "easeOut" } },
    };

    return (
        <section id="about" className="py-20 relative w-full flex flex-col items-center">
            <div className="max-w-6xl w-full px-6">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-section font-bold text-blue-500 mb-4">About Me</h2>
                    <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
                        Passionate full-stack developer with expertise in modern web technologies
                    </p>
                </div>

                <div className="grid md:grid-cols-2 gap-12 items-start">
                    {/* Left Column - Slide in from left */}
                    <motion.div
                        variants={slideLeft}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: false, amount: 0.3 }}
                        className="glass-card p-8 rounded-2xl shadow-lg hover:shadow-blue-500/50 transition-shadow duration-300 border border-gray-600"
                    >
                        <h3 className="text-2xl font-bold mb-6 bg-gradient-to-r from-purple-500 to-blue-500 bg-clip-text text-transparent">
                            Professional Summary
                        </h3>
                        <p className="text-gray-300 mb-6 leading-relaxed">
                            Full-Stack Developer with expertise in Laravel, React.js, .NET, Inertia.js, LAMP, and WordPress.
                        </p>
                        <p className="text-gray-300 mb-8 leading-relaxed">
                            Passionate about creating user-friendly solutions and collaborating with teams to deliver high-quality digital products.
                        </p>
                        <div className="space-y-4">
                            <div className="flex items-center text-gray-300">
                                <FontAwesomeIcon className="text-blue-500 mr-3" icon={faLocationDot} />
                                <span>Tangail, Bangladesh</span>
                            </div>
                            <div className="flex items-center text-gray-300">
                                <FontAwesomeIcon className="text-blue-500 mr-3" icon={faPhone} />
                                <span>+880 1614 618770</span>
                            </div>
                        </div>
                    </motion.div>

                    {/* Right Column - Slide in from right */}
                    <motion.div
                        variants={slideRight}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: false, amount: 0.3 }}
                        className="space-y-6"
                    >
                        {/* Education Card */}
                        <div className="glass-card p-6 rounded-xl shadow-lg hover:shadow-purple-500/50 transition-shadow duration-300 border border-gray-600">
                            <h4 className="text-xl font-semibold mb-2">
                                <FontAwesomeIcon className="text-purple-500" icon={faAward} /> Education
                            </h4>
                            <p className="text-muted-foreground font-bold">
                                Bachelor of Computer Science and Engineering
                            </p>
                            <p className="text-sm text-gray-300">
                                IUBAT - International University of Business Agriculture and Technology
                            </p>
                            <p className="text-sm text-gray-300">
                                <FontAwesomeIcon icon={faCalendar} /> Jan 2022 to present
                            </p>
                            <p className="text-sm mt-1 text-gray-300">CGPA 3.91/4.00</p>
                        </div>

                        {/* Languages Card */}
                        <div className="glass-card p-6 rounded-xl shadow-lg hover:shadow-green-500/50 transition-shadow duration-300 border border-gray-600">
                            <h4 className="text-xl font-semibold mb-4">Languages</h4>
                            <div className="space-y-2 text-muted-foreground">
                                <div className="flex justify-between items-center">
                                    <span>Bengali</span>
                                    <span className="text-blue-500 font-medium">Native</span>
                                </div>
                                <div className="flex justify-between items-center">
                                    <span>English</span>
                                    <span className="text-blue-500 font-medium">Fluent</span>
                                </div>
                                <div className="flex justify-between items-center">
                                    <span>Hindi/Urdu</span>
                                    <span className="text-blue-500 font-medium">Conversational</span>
                                </div>
                            </div>
                        </div>

                        {/* Stats */}
                        <div className="flex justify-center gap-8">
                            <div className="border border-gray-600 p-6 shadow-lg hover:shadow-green-500/50 transition-shadow duration-300 rounded-md">
                                <h4 className="text-3xl font-bold">2+</h4>
                                <p>Years Experience</p>
                            </div>
                            <div className="border border-gray-600 p-6 shadow-lg hover:shadow-purple-500/50 transition-shadow duration-300 rounded-md">
                                <h4 className="text-3xl font-bold">10+</h4>
                                <p>Projects Completed</p>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
