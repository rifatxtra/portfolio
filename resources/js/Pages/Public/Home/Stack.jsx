import React from "react";
import { motion } from "framer-motion";

const sectionColors = {
    Frontend: "from-pink-500 to-red-500",
    Backend: "from-green-500 to-teal-500",
    Database: "from-yellow-500 to-orange-500",
    Languages: "from-purple-500 to-pink-500",
    "Frameworks and Libraries": "from-indigo-500 to-purple-500",
    "Tools & Others": "from-cyan-500 to-blue-500",
};

const techStack = [
    {
        category: "Frontend",
        icon: (
            <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="lucide lucide-globe w-5 h-5 text-white"
            >
                {" "}
                <circle cx="12" cy="12" r="10"></circle>{" "}
                <path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"></path>{" "}
                <path d="M2 12h20"></path>{" "}
            </svg>
        ),
        skills: [
            { name: "React.js", level: 95 },
            { name: "Next.js", level: 90 },
            { name: "Inertia.js", level: 85 },
            { name: "JavaScript", level: 95 },
            { name: "Tailwind CSS", level: 90 },
            { name: "HTML/CSS", level: 95 },
        ],
    },
    {
        category: "Backend",
        icon: (
            <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="lucide lucide-server w-5 h-5 text-white"
            >
                {" "}
                <rect
                    x="2"
                    y="2"
                    width="20"
                    height="8"
                    rx="2"
                    ry="2"
                ></rect>{" "}
                <rect x="2" y="14" width="20" height="8" rx="2" ry="2"></rect>{" "}
                <line x1="6" y1="6" x2="6" y2="6"></line>{" "}
                <line x1="6" y1="18" x2="6" y2="18"></line>{" "}
            </svg>
        ),
        skills: [
            { name: "Laravel", level: 95 },
            { name: "PHP", level: 95 },
            { name: ".NET", level: 75 },
        ],
    },
    {
        category: "Database",
        icon: (
            <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="lucide lucide-database w-5 h-5 text-white"
            >
                {" "}
                <ellipse cx="12" cy="5" rx="9" ry="3"></ellipse>{" "}
                <path d="M3 5v14c0 1.657 4.03 3 9 3s9-1.343 9-3V5"></path>{" "}
                <path d="M3 12c0 1.657 4.03 3 9 3s9-1.343 9-3"></path>{" "}
            </svg>
        ),
        skills: [{ name: "MySQL", level: 90 }],
    },
    {
        category: "Languages",
        icon: (
            <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="lucide lucide-code w-5 h-5 text-white"
            >
                {" "}
                <polyline points="16 18 22 12 16 6"></polyline>{" "}
                <polyline points="8 6 2 12 8 18"></polyline>{" "}
            </svg>
        ),
        skills: [
            { name: "PHP", level: 95 },
            { name: "JavaScript", level: 90 },
            { name: "C", level: 85 },
            { name: "C++", level: 85 },
            { name: "Java", level: 70 },
            { name: "C#", level: 90 },
        ],
    },
    {
        category: "Frameworks and Libraries",
        icon: (
            <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="lucide lucide-layers w-5 h-5 text-white"
            >
                {" "}
                <polygon points="12 2 2 7 12 12 22 7 12 2"></polygon>{" "}
                <polyline points="2 17 12 22 22 17"></polyline>{" "}
                <polyline points="2 12 12 17 22 12"></polyline>{" "}
            </svg>
        ),
        skills: [
            { name: "Laravel", level: 95 },
            { name: "React.js", level: 95 },
            { name: "WordPress", level: 95 },
            { name: ".NET", level: 90 },
            { name: "Next.js", level: 70 },
            { name: "Inertia.js", level: 85 },
        ],
    },
    {
        category: "Tools & Others",
        icon: (
            <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="lucide lucide-tool w-5 h-5 text-white"
            >
                {" "}
                <path d="M14 2l3 3-3 3-3-3z"></path>{" "}
                <path d="M5 12l7 7-7 7"></path>{" "}
            </svg>
        ),
        skills: [
            { name: "Git", level: 90 },
            { name: "RESTful APIs", level: 90 },
            { name: "AI", level: 85 },
            { name: "VPS", level: 75 },
            { name: "Vite", level: 85 },
        ],
    },
];

const Stack = () => {
    return (
        <div id="stack" className="flex flex-col items-center py-10 w-full">
            <div className="my-2 flex flex-col items-center justify-center">
                <h2 className="text-3xl md:text-section font-bold text-blue-500 mb-4">
                    Tech Stack
                </h2>
                <p className="text-center text-lg max-w-2xl mx-auto">
                    Technologies and tools I work with to build amazing digital experiences
                </p>
            </div>
            <div className="mt-4 grid grid-cols-1 md:grid-cols-3 gap-6 w-4/5">
                {techStack.map((section, index) => (
                    <motion.div
                        key={section.category}
                        className="p-6 rounded-xl border border-gray-700 shadow-lg hover:scale-105 hover:shadow-purple-500/50 duration-200"
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.6, delay: index * 0.2 }}
                        viewport={{ once: false, amount: 0.3 }}
                    >
                        <div className="flex items-center mb-6">
                            <div
                                className={`w-10 h-10 rounded-lg flex items-center justify-center mr-4 bg-gradient-to-r ${
                                    sectionColors[section.category]
                                } transition-transform duration-300 group-hover:scale-110`}
                            >
                                {section.icon}
                            </div>
                            <h3
                                className="text-xl font-semibold"
                                style={{ color: "#fff" }}
                            >
                                {section.category}
                            </h3>
                        </div>
                        <div className="space-y-3">
                            {section.skills.map((skill) => (
                                <div key={skill.name}>
                                    <div className="flex justify-between mb-1">
                                        <span className="text-white">{skill.name}</span>
                                        <span className="text-white">{skill.level}%</span>
                                    </div>
                                    <div className="w-full bg-gray-700 rounded-full h-2.5">
                                        <div
                                            className="bg-blue-500 h-2.5 rounded-full"
                                            style={{ width: `${skill.level}%` }}
                                        ></div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </motion.div>
                ))}
            </div>
        </div>
    );
};

export default Stack;
