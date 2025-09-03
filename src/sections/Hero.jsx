// src/sections/Hero.jsx
import React from 'react';
import { motion } from 'framer-motion';
import { FaReact, FaJsSquare, FaHtml5, FaCss3Alt } from 'react-icons/fa';
import { SiVite, SiTailwindcss } from "react-icons/si";

const icons = [
  { id:'react', icon: <FaReact className="text-cyan-500" />, top: "10%", left: "15%" },
  { id:'js', icon: <FaJsSquare className="text-amber-400" />, top: "25%", left: "80%" },
  { id:'html', icon: <FaHtml5 className="text-orange-600" />, top: "70%", left: "10%" },
  { id:'css', icon: <FaCss3Alt className="text-blue-500" />, top: "80%", left: "90%" },
  { id:'tailwind', icon: <SiTailwindcss className="text-sky-400" />, top: "60%", left: "80%" },
  { id:'vite',
    icon: <SiVite />,
    top: "20%",
    left: "50%",
  },
];

const Hero = () => {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center text-center overflow-hidden px-4"
    >
      {/* Animated Floating Icons */}
      {icons.map((item, index) => (
        <motion.div
          key={index}
          className="absolute text-4xl  md:text-6xl text-neon-blue/20 dark:text-neon-pink/20"
          style={{ top: item.top, left: item.left, filter: item.id === 'vite' ? 'drop-shadow(0 0 2em #646cffaa)' : 'none', }}
          animate={{
            y: [0, -20, 0, 20, 0],
            rotate: [0, 10, -10, 0],
          }}
          transition={{
            duration: Math.random() * 5 + 5,
            repeat: Infinity,
            repeatType: "reverse",
            ease: "easeInOut",
          }}
        >
          {item.icon}
        </motion.div>
      ))}

      {/* Hero Content */}
      <div className="z-10">
        <motion.h1
          className="text-4xl md:text-6xl font-bold mb-2"
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          Thota Lokesh
        </motion.h1>
        <motion.h2
          className="text-lg md:text-2xl text-neon-blue dark:text-neon-pink mb-4"
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          Software Developer | Frontend Development (React.js, JavaScript)
        </motion.h2>
        <motion.p
          className="max-w-2xl mx-auto mb-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          “Passionate about building responsive, scalable, and user-friendly web
          applications.”
        </motion.p>
        <motion.div
          className="flex justify-center gap-4"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
        >
          <a
            href="#projects"
            className="px-6 py-3 bg-neon-blue text-white font-semibold rounded-lg shadow-lg hover:shadow-neon transition-shadow"
          >
            View My Work
          </a>
          <a
            href="/Lokesh_Thota.pdf"
            download
            className="px-6 drop-shadow-white py-3 border-2 border-neon-blue rounded-lg font-semibold hover:bg-neon-blue hover:text-white transition-colors"
          >
            Download Resume
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;