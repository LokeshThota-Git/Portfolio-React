// src/sections/Projects.jsx
import React from "react";
import { motion } from "framer-motion";
import { FiExternalLink } from "react-icons/fi";

const projectsData = [
  {
    title: "Job Finder - Frontend Web Application",
    description:
      "A responsive job search platform integrating the Adzuna API, featuring multi-country search, salary/job-type filters, pagination, and a mobile-first glassmorphism UI.",
    technologies: ["React.js", "JavaScript", "RESTful APIs", "Axios", "Vite"],
    liveLink: "https://lokeshthota-job-finder.netlify.app/",
  },
  {
    title: "Rock, Paper, Scissors – Web Game",
    description:
      "An interactive browser game built with vanilla JavaScript, showcasing strong DOM manipulation, custom animations, and local storage to persist user scores.",
    technologies: ["HTML5", "CSS3", "JavaScript"],
    liveLink: "https://lokeshthota-git.github.io/cuvette/",
  },
];

const ProjectCard = ({ project }) => (
  <motion.div
    className="border border-slate-300 dark:border-slate-700 rounded-lg p-6 flex flex-col h-full bg-white/20 dark:bg-black/40 backdrop-blur-sm"
    whileHover={{
      y: 2,
      scale: 1.02,
      boxShadow: "0 10px 30px -15px rgba(0, 191, 255, 0.3)",
    }}
    transition={{ duration: 0.3 }}
  >
    <div className="flex justify-between items-start mb-4">
      <h3 className="text-xl font-bold">{project.title}</h3>
      <a
        href={project.liveLink}
        target="_blank"
        rel="noopener noreferrer"
        className="text-2xl hover:text-neon-yellow"
      >
        <FiExternalLink />
      </a>
    </div>
    <p className="text-slate-600 dark:text-slate-400 mb-4 flex-grow">
      {project.description}
    </p>
    <div className="flex flex-wrap gap-2">
      {project.technologies.map((tech) => (
        <span
          key={tech}
          className="bg-slate-200 dark:bg-slate-700 px-3 py-1 rounded-full text-xs font-semibold"
        >
          {tech}
        </span>
      ))}
    </div>
  </motion.div>
);

const Projects = () => {
  return (
    <section id="projects" className="py-20 px-4 container mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      >
        <h2 className="text-4xl font-bold text-center mb-12">Projects</h2>
        <div className="grid md:grid-cols-2 gap-8">
          {projectsData.map((project, index) => (
            <ProjectCard key={index} project={project} />
          ))}
        </div>
      </motion.div>
    </section>
  );
};

export default Projects;
