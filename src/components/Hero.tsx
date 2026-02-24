import React from "react";
import { motion } from "framer-motion";
import { FaDownload } from "react-icons/fa";

const Hero = () => {
  return (
    <motion.section
      initial={{ opacity: 0, y: 80 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: false, amount: 0.3 }} // 🔥 changed here
      transition={{ duration: 0.8, ease: "easeOut" }}
      className="relative min-h-screen flex items-center overflow-hidden px-6 bg-gradient-to-br from-slate-50 via-white to-sky-50"
    >
      {/* Floating Background Blobs */}
      <div className="absolute top-[-100px] left-[-100px] w-72 h-72 bg-orange-300 opacity-20 blur-3xl rounded-full"></div>
      <div className="absolute bottom-[-120px] right-[-120px] w-96 h-96 bg-blue-300 opacity-20 blur-3xl rounded-full"></div>

      <div className="relative max-w-6xl mx-auto w-full grid md:grid-cols-2 gap-16 items-center">
        {/* LEFT CONTENT */}
        <div>
          <h1 className="text-6xl font-bold leading-tight">
            <span className="bg-gradient-to-r from-orange-500 to-pink-500 bg-clip-text text-transparent">
              Aanchal Singh
            </span>
          </h1>

          <p className="mt-6 text-xl font-medium text-gray-800">
            Backend Engineer • Data Analytics • Full Stack Development
          </p>

          <p className="mt-6 text-gray-600 leading-relaxed max-w-xl">
            I build scalable backend systems with Java and Spring Boot, craft
            modern frontend interfaces in React, and turn complex datasets into
            actionable insights using SQL and Python.
          </p>

          <div className="mt-8 flex gap-4">
            <a
              href="/Aanchal_Singh_Software_Engineer_Resume.pdf"
              download
              className="flex items-center gap-2 px-6 py-3 bg-orange-500 text-white rounded-xl 
              shadow-md hover:shadow-lg hover:scale-105 transition-all duration-300"
            >
              <FaDownload />
              Download Resume
            </a>
          </div>
        </div>

        {/* RIGHT IMAGE */}
        <div className="flex justify-center md:justify-end">
          <div
            className="relative w-80 h-80 rounded-3xl overflow-hidden shadow-2xl 
            border border-white/40 backdrop-blur-md hover:scale-105 transition-transform duration-300"
          >
            <img
              src="/aanchal.jpg"
              alt="Aanchal Singh"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-white/10"></div>
          </div>
        </div>
      </div>
    </motion.section>
  );
};

export default Hero;
