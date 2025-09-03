// src/sections/About.jsx
import React from "react";
import { motion } from "framer-motion";

const skills = [
  "JavaScript",
  "React.js",
  "HTML5",
  "CSS3",
  "Tailwind CSS",
  "Bootstrap",
  "Axios",
  "REST APIs",
  "Git",
  "GitHub",
  "Vite",
  "ESLint",
  "npm",
  "VS Code",
];

const softSkills = ["Debugging", "Collaboration", "Attention to Detail"];

const About = () => {
  return (
    <section id="about" className="py-20 px-4 container mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      >
        <h2 className="text-4xl font-bold text-center mb-4">About Me</h2>
        <p className="max-w-3xl mx-auto text-center mb-12">
          I'm a dedicated Software Developer with a degree in Electrical &
          Electronics Engineering and a deep passion for frontend development. I
          thrive on creating intuitive, high-performance web applications that
          provide a seamless user experience.
        </p>

        <h3 className="text-2xl font-bold text-center mb-6">
          Technical Skills
        </h3>
        <div className="flex flex-wrap justify-center gap-3 max-w-4xl mx-auto mb-12">
          {skills.map((skill) => (
            <span
              key={skill}
              className="bg-slate-200 dark:bg-slate-700 px-4 py-2 rounded-full text-sm font-semibold"
            >
              {skill}
            </span>
          ))}
        </div>

        <h3 className="text-2xl font-bold text-center mb-6">Soft Skills</h3>
        <div className="flex flex-wrap justify-center gap-3 max-w-4xl mx-auto">
          {softSkills.map((skill) => (
            <span
              key={skill}
              className="bg-neon-blue/20 text-neon-blue dark:bg-neon-pink/20 dark:text-neon-pink px-4 py-2 rounded-full text-sm font-semibold"
            >
              {skill}
            </span>
          ))}
        </div>
      </motion.div>
    </section>
  );
};

export default About;
