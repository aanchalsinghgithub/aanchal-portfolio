import React from "react";
import { motion } from "framer-motion";
import { FaCode, FaBrain, FaLayerGroup } from "react-icons/fa";

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.2,
    },
  },
};

const fadeUp = {
  hidden: { opacity: 0, y: 60 },
  visible: { opacity: 1, y: 0 },
};

const PersonalSection = () => {
  return (
    <motion.section
      initial="hidden"
      whileInView="visible"
      viewport={{ once: false, amount: 0.2 }} // 🔥 re-animates
      variants={containerVariants}
      className="py-28 px-6 bg-orange-50"
    >
      <div className="max-w-5xl mx-auto">
        {/* Title */}
        <motion.h2
          variants={fadeUp}
          transition={{ duration: 0.6 }}
          className="text-4xl font-bold text-center text-gray-900"
        >
          My Approach to Building Software
        </motion.h2>

        {/* Intro Philosophy */}
        <motion.p
          variants={fadeUp}
          transition={{ duration: 0.6 }}
          className="mt-6 text-center text-gray-700 leading-relaxed max-w-3xl mx-auto"
        >
          I see software development as more than just writing code. It’s about
          understanding problems deeply, designing clean solutions, and building
          systems that are reliable, scalable, and maintainable. I strive to
          combine technical clarity with thoughtful execution.
        </motion.p>

        {/* Pillars */}
        <motion.div
          variants={containerVariants}
          className="mt-16 grid md:grid-cols-3 gap-10"
        >
          {/* Pillar 1 */}
          <motion.div
            variants={fadeUp}
            transition={{ duration: 0.6 }}
            className="bg-white p-8 rounded-2xl border border-gray-200 shadow-md 
            hover:border-orange-500 hover:shadow-[0_0_25px_rgba(249,115,22,0.25)]
            transition-all duration-300 hover:-translate-y-1"
          >
            <div className="text-orange-500 text-2xl mb-5">
              <FaBrain />
            </div>

            <h3 className="text-xl font-semibold text-gray-900">
              Structured Thinking
            </h3>

            <p className="mt-4 text-gray-700 text-sm leading-relaxed">
              I prefer understanding root causes instead of applying quick
              fixes. Whether optimizing SQL queries or designing frontend
              components, I focus on clarity, structure, and long-term
              maintainability.
            </p>
          </motion.div>

          {/* Pillar 2 */}
          <motion.div
            variants={fadeUp}
            transition={{ duration: 0.6 }}
            className="bg-white p-8 rounded-2xl border border-gray-200 shadow-md 
            hover:border-orange-500 hover:shadow-[0_0_25px_rgba(249,115,22,0.25)]
            transition-all duration-300 hover:-translate-y-1"
          >
            <div className="text-orange-500 text-2xl mb-5">
              <FaCode />
            </div>

            <h3 className="text-xl font-semibold text-gray-900">
              Love for Craft
            </h3>

            <p className="mt-4 text-gray-700 text-sm leading-relaxed">
              I enjoy transforming ideas into working systems. There’s
              satisfaction in writing clean code, optimizing performance, and
              seeing a feature move from development to production.
            </p>
          </motion.div>

          {/* Pillar 3 */}
          <motion.div
            variants={fadeUp}
            transition={{ duration: 0.6 }}
            className="bg-white p-8 rounded-2xl border border-gray-200 shadow-md 
            hover:border-orange-500 hover:shadow-[0_0_25px_rgba(249,115,22,0.25)]
            transition-all duration-300 hover:-translate-y-1"
          >
            <div className="text-orange-500 text-2xl mb-5">
              <FaLayerGroup />
            </div>

            <h3 className="text-xl font-semibold text-gray-900">
              Full-System Perspective
            </h3>

            <p className="mt-4 text-gray-700 text-sm leading-relaxed">
              With experience across frontend, backend, data systems, and cloud
              deployment, I understand how different layers of an application
              interact. This helps me build solutions that are both user-focused
              and technically robust.
            </p>
          </motion.div>
        </motion.div>
      </div>
    </motion.section>
  );
};

export default PersonalSection;
