"use client";

import { motion } from "framer-motion";
import { Heart, Github, Linkedin, Twitter, Mail, ArrowUp } from "lucide-react";

const footerLinks = {
  navigation: [
    { name: "Home", href: "#home" },
    { name: "About", href: "#about" },
    { name: "Skills", href: "#skills" },
    { name: "Projects", href: "#projects" },
  ],
  connect: [
    { name: "GitHub", href: "https://github.com/syednaqeeb", icon: Github },
    { name: "LinkedIn", href: "https://linkedin.com/in/syednaqeeb", icon: Linkedin },
    { name: "Twitter", href: "https://twitter.com/syednaqeeb", icon: Twitter },
    { name: "Email", href: "mailto:syed.naqeeb@example.com", icon: Mail },
  ],
};

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative pt-20 pb-8 px-4 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-t from-card-bg-solid to-transparent pointer-events-none" />

      {/* Decorative Elements */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent" />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Main Footer Content */}
        <div className="grid md:grid-cols-3 gap-12 mb-16">
          {/* Brand Section */}
          <div>
            <motion.a
              href="#home"
              whileHover={{ scale: 1.05 }}
              className="inline-block text-3xl font-bold gradient-text mb-4"
            >
              SN
            </motion.a>
            <p className="text-text-muted mb-6 max-w-xs">
              Full-Stack Developer passionate about creating exceptional digital
              experiences with modern technologies.
            </p>
            <div className="flex gap-3">
              {footerLinks.connect.map((link) => (
                <motion.a
                  key={link.name}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.2, y: -3 }}
                  whileTap={{ scale: 0.9 }}
                  className="p-2 glass-card rounded-lg hover:bg-primary/10 transition-colors"
                  aria-label={link.name}
                >
                  <link.icon className="w-4 h-4" />
                </motion.a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              {footerLinks.navigation.map((link) => (
                <li key={link.name}>
                  <motion.a
                    href={link.href}
                    whileHover={{ x: 5 }}
                    className="text-text-muted hover:text-primary transition-colors inline-block"
                  >
                    {link.name}
                  </motion.a>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter / CTA */}
          <div>
            <h4 className="font-semibold mb-4">Let&apos;s Connect</h4>
            <p className="text-text-muted text-sm mb-4">
              Interested in working together? Feel free to reach out!
            </p>
            <motion.a
              href="#contact"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="btn-primary inline-flex items-center gap-2 text-sm"
            >
              <Mail className="w-4 h-4" />
              Get in Touch
            </motion.a>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-border flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-text-muted text-sm flex items-center gap-1">
            &copy; {currentYear} Syed Naqeeb. Made with
            <motion.span
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 1, repeat: Infinity }}
            >
              <Heart className="w-4 h-4 text-error fill-error" />
            </motion.span>
            in India
          </p>

          {/* Scroll to Top */}
          <motion.button
            onClick={scrollToTop}
            whileHover={{ scale: 1.1, y: -3 }}
            whileTap={{ scale: 0.9 }}
            className="p-3 glass-card rounded-full hover:bg-primary/10 transition-colors group"
            aria-label="Scroll to top"
          >
            <ArrowUp className="w-4 h-4 group-hover:text-primary transition-colors" />
          </motion.button>
        </div>
      </div>
    </footer>
  );
}
