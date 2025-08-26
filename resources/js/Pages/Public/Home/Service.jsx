import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import React from "react";
import { motion } from "framer-motion";

const Service = () => {
  const services = [
    {
      id: 1,
      icon: "fa-solid fa-code",
      title: "Full-Stack Development",
      description:
        "End-to-end web application development using Laravel, React.js, Next.js, and Inertia.js with modern best practices.",
      features: ["Custom Web Applications", "API Development", "Database Design", "Clean Architecture"],
    },
    {
      id: 2,
      icon: "fa-brands fa-react",
      title: "Frontend Development",
      description:
        "Building responsive, interactive user interfaces with React.js, Next.js, and modern CSS frameworks.",
      features: ["Responsive Design", "Interactive UI/UX", "Performance Optimization", "Cross-browser Compatibility"],
    },
    {
      id: 3,
      icon: "fa-solid fa-server",
      title: "Backend Development",
      description:
        "Robust server-side solutions with Laravel, PHP, and efficient database management systems.",
      features: ["RESTful APIs", "Database Optimization", "Server Logic", "Authentication Systems"],
    },
    {
      id: 4,
      icon: "fa-brands fa-wordpress",
      title: "WordPress Development",
      description:
        "Custom WordPress themes, plugins, and e-commerce solutions tailored to your business needs.",
      features: ["Custom Themes", "Plugin Development", "E-commerce Solutions", "Content Management"],
    },
    {
      id: 5,
      icon: "fa-solid fa-tachometer-alt",
      title: "Performance Optimization",
      description:
        "Optimizing web applications for speed, scalability, and optimal user experience.",
      features: ["Speed Optimization", "Code Refactoring", "Database Tuning", "Caching Strategies"],
    },
    {
      id: 6,
      icon: "fa-solid fa-shield-alt",
      title: "Security & Maintenance",
      description:
        "Implementing security best practices and providing ongoing maintenance for web applications.",
      features: ["Security Audits", "Data Protection", "Regular Updates"],
    },
  ];

  // Card animation variants
  const cardVariants = {
    hiddenLeft: { opacity: 0, x: -50 },
    hiddenRight: { opacity: 0, x: 50 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.6, ease: "easeOut" },
    },
  };

  return (
    <section id="services" className="py-20 relative">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-section font-bold text-blue-500 mb-4">
            Services
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Comprehensive web development services to bring your ideas to life
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.id}
              className="p-6 rounded-xl group border border-gray-700 shadow-lg hover:shadow-purple-500/50 hover:scale-105 hover:shadow-xl hover:shadow-primary/30 transition-all duration-300"
              initial={index % 2 === 0 ? "hiddenLeft" : "hiddenRight"}
              whileInView="visible"
              viewport={{ once: false, amount: 0.3 }}
              variants={cardVariants}
            >
              <h3 className="text-xl font-semibold mb-3 flex items-center gap-3">
                <div className="w-12 h-12 flex items-center justify-center bg-purple-500 rounded-md">
                  <i className={`${service.icon} text-white text-xl`}></i>
                </div>
                {service.title}
              </h3>
              <p className="text-muted-foreground mb-4 leading-relaxed">
                {service.description}
              </p>
              <ul className="space-y-2">
                {service.features.map((feature, idx) => (
                  <li
                    key={idx}
                    className="flex items-center text-sm text-muted-foreground group-hover:text-primary transition-colors duration-300"
                  >
                    <div className="w-1.5 h-1.5 bg-blue-500 rounded-full mr-3"></div>
                    {feature}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Service;
