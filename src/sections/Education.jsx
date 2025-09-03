// src/sections/Education.jsx
import React from "react";
import { motion } from "framer-motion";

const educationData = [
  {
    degree: "B.Tech – Electrical & Electronics Engineering",
    institution: "Aditya Engineering College",
    period: "2021–2024",
    score: "CGPA: 7.03",
  },
  {
    degree: "Diploma – Electrical & Electronics Engineering",
    institution: "Andhra Polytechnic College",
    period: "2018–2021",
    score: "62.4%",
  },
];

const Education = () => {
  return (
    <section id="education" className="py-20 px-4 container mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      >
        <h2 className="text-4xl font-bold text-center mb-12">Education</h2>
        <div className="max-w-2xl mx-auto space-y-8">
          {educationData.map((edu, index) => (
            <div key={index} className="border-l-4 border-neon-blue pl-4">
              <p className="font-bold text-lg">{edu.degree}</p>
              <p className="text-slate-600 dark:text-slate-400">
                {edu.institution}
              </p>
              <p className="text-sm text-slate-500">
                {edu.period} | {edu.score}
              </p>
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  );
};

export default Education;
