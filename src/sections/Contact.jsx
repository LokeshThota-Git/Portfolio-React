// src/sections/Contact.jsx
import React from "react";
import { motion } from "framer-motion";
import { FiMail, FiPhone, FiGithub, FiLinkedin } from "react-icons/fi";

const Contact = () => {
  return (
    <section id="contact" className="py-20 px-4 container mx-auto text-center">
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      >
        <h2 className="text-4xl font-bold mb-4">Get In Touch</h2>
        <p className="max-w-xl mx-auto mb-8">
          I'm currently open to new opportunities. Feel free to reach out via
          email or connect with me on social media.
        </p>
        <div className="space-y-4 mb-8">
          <a
            href="mailto:lokeshthota2002@gmail.com"
            className="flex items-center justify-center gap-3 text-lg hover:text-neon-blue"
          >
            <FiMail /> lokeshthota2002@gmail.com
          </a>
          <div className="flex items-center justify-center gap-3 text-lg">
            <FiPhone /> +91-9110798489
          </div>
        </div>
        <div className="flex justify-center gap-6 text-3xl">
          <a
            href="https://github.com/LokeshThota-Git"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-neon-blue"
          >
            <FiGithub />
          </a>
          <a
            href="https://www.linkedin.com/in/thotalokesh"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-neon-blue"
          >
            <FiLinkedin />
          </a>
        </div>
      </motion.div>
    </section>
  );
};

export default Contact;
