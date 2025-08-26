import { faGithub, faLinkedin } from "@fortawesome/free-brands-svg-icons";
import { faEnvelope, faLocationDot, faPaperPlane, faPhone } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import React, { useState } from "react";
import { motion } from "framer-motion";
import { Inertia } from "@inertiajs/inertia";

export default function Contact() {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        subject: "",
        message: "",
    });
    const [status, setStatus] = useState("");

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        setStatus("Sending...");

        Inertia.post("/contact-form-submit", formData, {
            onSuccess: (response) => {
                setStatus("Message sent successfully!");
                setFormData({ name: "", email: "", subject: "", message: "" });
            },
            onError: (errors) => {
                setStatus("Failed to send message. Try again.");
            },
            onFinish: () => {
                setTimeout(() => setStatus(""), 5000); // clear status after 5 seconds
            },
        });
    };

    const socialLinks = [
        { icon: faGithub, href: "https://github.com/rifatxtra", label: "GitHub" },
        { icon: faLinkedin, href: "https://www.linkedin.com/in/rifatxtra/", label: "LinkedIn" },
        { icon: faEnvelope, href: "mailto:contact@rifatextra.com", label: "Email" },
    ];

    const containerVariants = {
        hidden: { opacity: 0, y: 50 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
    };

    return (
        <motion.section
            id="contact"
            className="py-20 bg-gray-900 text-white w-full md:w-[80%] flex flex-col items-center mx-auto"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: false, amount: 0.2 }}
        >
            <div className="flex flex-col items-center">
                <h2 className="text-3xl md:text-section font-bold text-blue-500 mb-4">Get In Touch</h2>
                <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
                    Let's discuss your next project and bring your ideas to life
                </p>
            </div>

            <div className="w-full flex flex-col md:flex-row items-stretch justify-center mt-8 gap-6">
                {/* Let's Connect Box */}
                <motion.div
                    whileHover={{ scale: 1.05 }}
                    className="w-full md:w-1/2 border border-gray-400 border-opacity-20 rounded-lg shadow-lg p-6 flex flex-col gap-4"
                >
                    <h3 className="text-2xl text-purple-500 font-bold">Let's Connect</h3>
                    <p className="text-gray-400">
                        I'm always open to discussing new opportunities, interesting projects, or potential collaborations.
                        Whether you have a specific project in mind or just want to connect, feel free to reach out.
                    </p>
                    <div className="flex flex-col gap-3">
                        <div className="flex items-center gap-3">
                            <FontAwesomeIcon icon={faEnvelope} className="text-white w-6 h-6 bg-gradient-to-r from-purple-500 to-blue-500 p-2 rounded-lg"/>
                            <div>
                                <p className="text-white font-bold text-[18px]">Email</p>
                                <a href="mailto:contact@rifatxtra.com" className="text-[16px] text-gray-400 hover:text-blue-500 transition-colors duration-300">
                                    contact@rifatxtra.com
                                </a>
                            </div>
                        </div>
                        <div className="flex items-center gap-3">
                            <FontAwesomeIcon icon={faPhone} className="text-white w-6 h-6 bg-gradient-to-r from-purple-500 to-blue-500 p-2 rounded-lg"/>
                            <div>
                                <p className="text-white font-bold text-[18px]">Phone</p>
                                <a href="tel:+8801614618770" className="text-[16px] text-gray-400 hover:text-blue-500 transition-colors duration-300">
                                    +880 1614 618770
                                </a>
                            </div>
                        </div>
                        <div className="flex items-center gap-3">
                            <FontAwesomeIcon icon={faLocationDot} className="text-white w-6 h-6 bg-gradient-to-r from-purple-500 to-blue-500 p-2 rounded-lg"/>
                            <div>
                                <p className="text-white font-bold text-[18px]">Location</p>
                                <p className="text-[16px] text-gray-400 hover:text-blue-500 transition-colors duration-300">Tangail, Bangladesh</p>
                            </div>
                        </div>
                    </div>
                    <div className="w-full border border-b border-gray-300 border-opacity-20 my-4"></div>
                    <div className="flex flex-col items-center gap-3">
                        <p className="text-white font-bold">Follow me on:</p>
                        <div className="flex space-x-4">
                            {socialLinks.map((link, idx) => (
                                <a
                                    key={idx}
                                    href={link.href}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label={link.label}
                                    className="w-10 h-10 flex items-center justify-center rounded-lg bg-gray-800 text-white hover:bg-gradient-to-r hover:from-blue-500 hover:to-purple-500 transition-all duration-300"
                                >
                                    <FontAwesomeIcon icon={link.icon} className="w-5 h-5" />
                                </a>
                            ))}
                        </div>
                    </div>
                </motion.div>

                {/* Send a Message Box */}
                <motion.div
                    whileHover={{ scale: 1.05 }}
                    className="w-full md:w-1/2 border border-gray-400 border-opacity-20 rounded-lg shadow-lg p-6 flex flex-col gap-4"
                >
                    <h3 className="text-2xl text-purple-500 font-bold">Send a Message</h3>
                    <form className="w-full flex flex-col space-y-4 mt-4" onSubmit={handleSubmit}>
                        <div className="flex flex-col md:flex-row gap-3">
                            <input
                                type="text"
                                name="name"
                                placeholder="Your Name *"
                                value={formData.name}
                                onChange={handleChange}
                                className="block w-full p-2 bg-gray-800 border border-gray-600 rounded-lg focus:ring-blue-500 focus:border-blue-500 text-white placeholder-gray-400"
                                required
                            />
                            <input
                                type="email"
                                name="email"
                                placeholder="Your Email *"
                                value={formData.email}
                                onChange={handleChange}
                                className="block w-full p-2 bg-gray-800 border border-gray-600 rounded-lg focus:ring-blue-500 focus:border-blue-500 text-white placeholder-gray-400"
                                required
                            />
                        </div>
                        <input
                            type="text"
                            name="subject"
                            placeholder="Subject *"
                            value={formData.subject}
                            onChange={handleChange}
                            className="block w-full p-2 bg-gray-800 border border-gray-600 rounded-lg focus:ring-blue-500 focus:border-blue-500 text-white placeholder-gray-400"
                            required
                        />
                        <textarea
                            name="message"
                            placeholder="Your Message *"
                            rows="4"
                            value={formData.message}
                            onChange={handleChange}
                            className="block w-full p-2 bg-gray-800 border border-gray-600 rounded-lg focus:ring-blue-500 focus:border-blue-500 text-white placeholder-gray-400"
                            required
                        ></textarea>
                        <button type="submit" className="w-full bg-gradient-to-r from-blue-500 to-purple-500 text-white font-bold py-2 px-4 rounded-lg hover:scale-105 transition-transform duration-300">
                            <FontAwesomeIcon icon={faPaperPlane} /> Send Message
                        </button>
                        {status && <p className="text-center text-green-400 mt-2">{status}</p>}
                    </form>
                </motion.div>
            </div>
        </motion.section>
    );
}
