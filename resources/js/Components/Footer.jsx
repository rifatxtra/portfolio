import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { 
  faGithub, 
  faLinkedin, 
  faReact 
} from "@fortawesome/free-brands-svg-icons";
import { 
  faHeart, 
  faCode, 
  faEnvelope, 
  faPhone,
  faLocationDot
} from "@fortawesome/free-solid-svg-icons";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const socialLinks = [
    { icon: faGithub, href: "https://github.com/rifatxtra", label: "GitHub" },
    { icon: faLinkedin, href: "https://www.linkedin.com/in/rifatxtra/", label: "LinkedIn" },
    { icon: faEnvelope, href: "mailto:contact@rifatxtra.com", label: "Email" }
  ];

  const quickLinks = [
    { label: "About", href: "#about" },
    { label: "Services", href: "#services" },
    { label: "Works", href: "#featured" },
    { label: "Projects", href: "#projects" },
    { label: "Stack", href: "#stack" },
    { label: "Contact", href: "#contact" }
  ];

  const scrollToSection = (href) => {
    const element = document.querySelector(href);
    if (element) element.scrollIntoView({ behavior: "smooth" });
  };

  const scrollToTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  return (
    <footer className="bg-card border-t border-border">
      <div className="container mx-auto px-6 py-12">
        <div className="grid md:grid-cols-3 gap-10">
          
          {/* Brand Section */}
          <div className="flex flex-col items-start space-y-4">
            <button
              onClick={scrollToTop}
              className="text-3xl md:text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-500 to-purple-500 transition-transform duration-300 hover:scale-105"
            >
              Rashedul Islam
            </button>
            <p className="text-muted-foreground leading-relaxed">
              Full Stack Developer passionate about creating impactful digital solutions with modern web technologies.
            </p>
            <div className="flex space-x-4">
              {socialLinks.map((link, idx) => (
                <a
                  key={idx}
                  href={link.href}
                  target={link.href.startsWith("http") ? "_blank" : undefined}
                  rel={link.href.startsWith("http") ? "noopener noreferrer" : undefined}
                  aria-label={link.label}
                  className="w-10 h-10 flex items-center justify-center rounded-lg bg-gray-800 text-white hover:bg-gradient-to-r hover:from-blue-500 hover:to-purple-500 transition-all duration-300"
                >
                  <FontAwesomeIcon icon={link.icon} className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div className="flex flex-col space-y-4">
            <h3 className="text-lg font-semibold text-purple-500">Quick Links</h3>
            <nav className="flex flex-col space-y-2">
              {quickLinks.map((link, idx) => (
                <button
                  key={idx}
                  onClick={() => scrollToSection(link.href)}
                  className="text-muted-foreground hover:text-blue-500 transition-colors relative group text-left hover:underline duration-200"
                >
                  {link.label}
                  <span className="absolute bottom-0 left-0 w-0 h-[2px] y transition-all duration-300 group-hover:w-full"></span>
                </button>
              ))}
            </nav>
          </div>

          {/* Contact Info */}
          <div className="flex flex-col space-y-4">
            <h3 className="text-lg font-semibold text-purple-500">Get In Touch</h3>
            <div className="flex flex-col space-y-2 text-muted-foreground">
              <p><FontAwesomeIcon icon={faLocationDot}/> {" "}Tangail, Bangladesh</p>
              <a href="tel:+8801614618770" className="hover:text-primary transition-colors duration-300">
                <FontAwesomeIcon icon={faPhone}/>{" "}+880 1614 618770
              </a>
              <a href="mailto:contact@rifatxtra.com" className="hover:text-primary transition-colors duration-300">
                <FontAwesomeIcon icon={faEnvelope}/>{" "}contact@rifatxtra.com
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="mt-12 pt-8 border-t border-border flex flex-col justify-center items-center text-muted-foreground text-sm space-y-2 md:space-y-0">
          <div className="flex flex-row items-center space-x-1">
            <span>© {currentYear} Md. Rashedul Islam. Made with</span>
            <FontAwesomeIcon icon={faHeart} className="w-4 h-4 text-red-500 animate-pulse" />
            <span>and</span>
            <FontAwesomeIcon icon={faCode} className="w-4 h-4 text-primary" />
          </div>
          
        </div>
      </div>
    </footer>
  );
};

export default Footer;
