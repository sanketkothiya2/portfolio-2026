"use client";

import { motion } from "framer-motion";
import { FiGithub, FiLinkedin, FiMail, FiHeart } from "react-icons/fi";

const footerLinks = [
  { icon: FiGithub, href: "https://github.com/sanketkothiya2", label: "GitHub" },
  { icon: FiLinkedin, href: "https://linkedin.com/in/sanket-kothiya", label: "LinkedIn" },
  { icon: FiMail, href: "mailto:sanketkothiya1309@gmail.com", label: "Email" },
];

export default function Footer() {
  return (
    <footer className="py-12 px-6 border-t border-card-border">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Logo */}
          <motion.a
            href="#home"
            whileHover={{ scale: 1.05 }}
            className="text-xl font-bold"
          >
            <span className="gradient-text">Sanket Kothiya</span>
          </motion.a>

          {/* Social links */}
          <div className="flex items-center gap-4">
            {footerLinks.map((link) => (
              <motion.a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.15, y: -2 }}
                whileTap={{ scale: 0.9 }}
                className="p-2.5 rounded-xl glass text-muted hover:text-primary transition-colors"
                aria-label={link.label}
              >
                <link.icon className="w-4 h-4" />
              </motion.a>
            ))}
          </div>

          {/* Copyright */}
          <p className="text-sm text-muted flex items-center gap-1">
            Built with <FiHeart className="w-3 h-3 text-red-400" /> &copy;{" "}
            {new Date().getFullYear()} Sanket Kothiya
          </p>
        </div>
      </div>
    </footer>
  );
}
