// src/sections/Certifications.jsx
import React from "react";
import { motion } from "framer-motion";

const Certifications = () => {
  return (
    <section id="certifications" className="py-20 px-4 container mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="max-w-2xl mx-auto text-center"
      >
        <h2 className="text-4xl font-bold mb-8">Certifications</h2>
        <div className="bg-slate-200 dark:bg-slate-800 p-6 rounded-lg">
          <p className="font-bold text-lg">
            Career Essentials in Generative AI
          </p>
          <p className="text-slate-600 dark:text-slate-400">
            Issued by: Microsoft & LinkedIn (2024)
          </p>
        </div>
      </motion.div>
    </section>
  );
};

export default Certifications;
