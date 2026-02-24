import React, { useRef, useEffect } from "react";
import { motion, useAnimation, useInView } from "framer-motion";
import { FaBriefcase, FaMapMarkerAlt } from "react-icons/fa";

const Experience = () => {
  const ref = useRef(null);
  const controls = useAnimation();
  const isInView = useInView(ref, { amount: 0.3 });

  useEffect(() => {
    if (isInView) {
      controls.start({
        opacity: 1,
        y: 0,
        transition: { duration: 0.8, ease: "easeOut" },
      });
    } else {
      controls.start({
        opacity: 0,
        y: 80,
        transition: { duration: 0.6, ease: "easeIn" },
      });
    }
  }, [isInView, controls]);

  return (
    <motion.section
      id="experience"
      ref={ref}
      animate={controls}
      initial={{ opacity: 0, y: 80 }}
      className="py-24 px-6 bg-gray-50"
    >
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold text-center text-gray-900">
          Professional <span className="text-orange-500">Experience</span>
        </h2>

        <p className="text-center text-gray-600 mt-4">
          Building scalable backend systems and data-driven enterprise
          solutions.
        </p>

        <div className="mt-16 relative border-l-2 border-orange-200 pl-10">
          <div
            className="relative bg-white p-8 rounded-2xl border border-gray-200 shadow-md 
          hover:border-orange-500 hover:shadow-orange-500/20 hover:shadow-xl 
          transition-all duration-300 hover:-translate-y-1"
          >
            <div className="absolute -left-[34px] top-8 w-5 h-5 bg-orange-500 rounded-full border-4 border-white shadow-md" />

            <div className="flex items-center gap-3">
              <FaBriefcase className="text-orange-500" />
              <h3 className="text-2xl font-semibold text-gray-800">
                Software Engineer – Teliolabs Communications
              </h3>
            </div>

            <div className="flex items-center gap-2 text-gray-500 mt-2">
              <FaMapMarkerAlt className="text-sm text-gray-400" />
              <p>Feb 2024 – Nov 2025 | Hyderabad, India</p>
            </div>

            <ul className="mt-8 space-y-4 text-gray-700 text-sm leading-relaxed">
              <li>
                • Built Spring Boot microservices for FTP → Oracle ingestion
                pipelines.
              </li>
              <li>
                • Optimized SQL/PLSQL to improve report performance and
                efficiency.
              </li>
              <li>• Developed Oracle UIM RuleSets & Java extensions.</li>
              <li>• Built BI Publisher dashboards.</li>
              <li>• Mentored team members in SQL optimization.</li>
              <li>• Deployed backend services on OCI.</li>
            </ul>
          </div>
        </div>
      </div>
    </motion.section>
  );
};

export default Experience;
