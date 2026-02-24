import React from "react";
import { motion } from "framer-motion";
import { FaCode, FaServer, FaChartLine } from "react-icons/fa";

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

const About = () => {
  return (
    <motion.section
      id="about"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: false, amount: 0.2 }} // 🔥 changed here
      variants={containerVariants}
      className="py-28 px-6 bg-gradient-to-br from-white via-slate-50 to-sky-50"
    >
      <div className="max-w-6xl mx-auto">
        {/* Title */}
        <motion.h2
          variants={fadeUp}
          transition={{ duration: 0.6 }}
          className="text-4xl font-bold text-center"
        >
          <span className="text-orange-500">About Me</span>
        </motion.h2>

        {/* Intro */}
        <motion.p
          variants={fadeUp}
          transition={{ duration: 0.6 }}
          className="mt-10 text-center text-gray-600 leading-relaxed max-w-3xl mx-auto text-lg"
        >
          I’m a full-stack engineer focused on building scalable systems that
          deliver measurable business impact. I work across{" "}
          <span className="font-medium text-gray-800">React & TypeScript</span>{" "}
          on the frontend and{" "}
          <span className="font-medium text-gray-800">Java & Spring Boot</span>{" "}
          on the backend, designing clean architectures that remain reliable as
          products grow. Leveraging{" "}
          <span className="font-medium text-gray-800">
            SQL, Python, and Power BI
          </span>
          , I transform data into insights that improve performance and
          decision-making.
        </motion.p>

        {/* Pillars */}
        <motion.div
          variants={containerVariants}
          className="mt-20 grid md:grid-cols-3 gap-10"
        >
          {/* Frontend */}
          <motion.div
            variants={fadeUp}
            transition={{ duration: 0.6 }}
            className="group bg-white p-8 rounded-2xl border border-gray-200 shadow-sm 
            hover:shadow-xl hover:-translate-y-2 transition-all duration-300"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="p-3 bg-orange-100 text-orange-500 rounded-lg">
                <FaCode />
              </div>
              <h3 className="text-xl font-semibold text-gray-900">
                Frontend Systems
              </h3>
            </div>
            <p className="text-gray-600 text-sm leading-relaxed">
              I design responsive and maintainable user interfaces using React
              and TypeScript, ensuring clarity in component architecture and
              performance-driven interactions.
            </p>
          </motion.div>

          {/* Backend */}
          <motion.div
            variants={fadeUp}
            transition={{ duration: 0.6 }}
            className="group bg-white p-8 rounded-2xl border border-gray-200 shadow-sm 
            hover:shadow-xl hover:-translate-y-2 transition-all duration-300"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="p-3 bg-blue-100 text-blue-500 rounded-lg">
                <FaServer />
              </div>
              <h3 className="text-xl font-semibold text-gray-900">
                Backend Architecture
              </h3>
            </div>
            <p className="text-gray-600 text-sm leading-relaxed">
              I architect RESTful services using Java and Spring Boot, focusing
              on scalable system design and optimized SQL queries.
            </p>
          </motion.div>

          {/* Data */}
          <motion.div
            variants={fadeUp}
            transition={{ duration: 0.6 }}
            className="group bg-white p-8 rounded-2xl border border-gray-200 shadow-sm 
            hover:shadow-xl hover:-translate-y-2 transition-all duration-300"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="p-3 bg-purple-100 text-purple-500 rounded-lg">
                <FaChartLine />
              </div>
              <h3 className="text-xl font-semibold text-gray-900">
                Data & Performance
              </h3>
            </div>
            <p className="text-gray-600 text-sm leading-relaxed">
              Using SQL, Python, and Power BI, I build efficient workflows and
              dashboards that surface actionable insights.
            </p>
          </motion.div>
        </motion.div>
      </div>
    </motion.section>
  );
};

export default About;
