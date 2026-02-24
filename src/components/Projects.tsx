import React, { useRef, useEffect } from "react";
import { motion, useAnimation, useInView } from "framer-motion";
import { FaGithub } from "react-icons/fa";

const ProjectCard = ({
  title,
  description,
  highlights = [],
  stack,
  link,
  delay = 0,
}: any) => (
  <motion.div
    initial={{ opacity: 0, y: 60 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.6, delay }}
    className="relative group bg-white p-8 rounded-2xl border border-gray-200 shadow-md 
    hover:border-orange-500 hover:shadow-[0_0_25px_rgba(249,115,22,0.25)] 
    transition-all duration-300 hover:-translate-y-2 flex flex-col justify-between min-h-[360px] overflow-hidden"
  >
    <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-pink-500 to-orange-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

    <div>
      <h3 className="text-xl font-semibold bg-gradient-to-r from-pink-500 via-orange-500 to-red-500 bg-clip-text text-transparent">
        {title}
      </h3>

      <p className="mt-4 text-gray-700 leading-relaxed">{description}</p>

      {highlights.length > 0 && (
        <ul className="mt-5 space-y-2 text-sm text-gray-700 list-disc list-inside">
          {highlights.map((point: string, index: number) => (
            <li key={index}>{point}</li>
          ))}
        </ul>
      )}
    </div>

    <div className="mt-6">
      <div className="flex flex-wrap gap-2 mb-4">
        {stack.split(" | ").map((tech: string, index: number) => (
          <span
            key={index}
            className="px-3 py-1 text-xs bg-orange-100 text-orange-600 rounded-full"
          >
            {tech}
          </span>
        ))}
      </div>

      {link && (
        <a
          href={link}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 text-sm text-gray-600 hover:text-pink-500 transition"
        >
          <FaGithub />
          View on GitHub
        </a>
      )}
    </div>
  </motion.div>
);

const Projects = () => {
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
      id="projects"
      ref={ref}
      animate={controls}
      initial={{ opacity: 0, y: 80 }}
      className="py-24 px-6 bg-white"
    >
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold text-center text-gray-900">
          My <span className="text-orange-500">Projects</span>
        </h2>

        <div className="mt-12 grid md:grid-cols-2 gap-8">
          <ProjectCard
            delay={0.1}
            title="OAP Reporting Optimization"
            description="Optimized enterprise SQL/PLSQL reports."
            highlights={[
              "Reduced execution time by 70%",
              "Improved data retrieval by 50%",
              "Built automated BI dashboards",
            ]}
            stack="Oracle SQL | PL/SQL | OAP"
          />

          <ProjectCard
            delay={0.2}
            title="Unified Inventory Management"
            description="Developed Oracle UIM customizations."
            highlights={[
              "Built RuleSets & Java extensions",
              "Automated workflows",
              "Reduced manual effort",
            ]}
            stack="Java | Oracle UIM | Git"
          />

          <ProjectCard
            delay={0.3}
            title="Voice Core Data Ingestion"
            description="Built Spring Boot microservices."
            highlights={[
              "Automated ingestion",
              "PL/SQL validation workflows",
              "Reusable SQL scripts",
            ]}
            stack="Spring Boot | Oracle DB | PL/SQL"
          />

          <ProjectCard
            delay={0.4}
            title="Goodcabs Data Analytics"
            description="Built KPI dashboards."
            highlights={[
              "Retention analysis",
              "Power BI dashboards",
              "SQL reports",
            ]}
            stack="Power BI | SQL"
            link="https://github.com/aanchalsinghgithub/Power_BI_Data_Insights"
          />
        </div>
      </div>
    </motion.section>
  );
};

export default Projects;
