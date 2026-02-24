import { motion } from "framer-motion";
import {
  FaReact,
  FaJava,
  FaGitAlt,
  FaDatabase,
  FaChartBar,
  FaCloud,
  FaHtml5,
  FaCss3Alt,
} from "react-icons/fa";

import {
  SiTypescript,
  SiJavascript,
  SiSpringboot,
  SiTailwindcss,
  SiOracle,
} from "react-icons/si";

const skills = [
  {
    name: "React",
    icon: <FaReact />,
    level: 85,
    gradient: "from-cyan-400 to-blue-500",
  },
  {
    name: "TypeScript",
    icon: <SiTypescript />,
    level: 80,
    gradient: "from-blue-500 to-indigo-600",
  },
  {
    name: "JavaScript",
    icon: <SiJavascript />,
    level: 85,
    gradient: "from-yellow-400 to-orange-500",
  },
  {
    name: "Tailwind CSS",
    icon: <SiTailwindcss />,
    level: 90,
    gradient: "from-teal-400 to-emerald-500",
  },
  {
    name: "Java",
    icon: <FaJava />,
    level: 85,
    gradient: "from-red-400 to-pink-500",
  },
  {
    name: "Spring Boot",
    icon: <SiSpringboot />,
    level: 80,
    gradient: "from-green-400 to-lime-500",
  },
  {
    name: "Oracle SQL",
    icon: <SiOracle />,
    level: 90,
    gradient: "from-orange-400 to-red-500",
  },
  {
    name: "PL/SQL",
    icon: <FaDatabase />,
    level: 75,
    gradient: "from-purple-400 to-indigo-500",
  },
  {
    name: "Power BI",
    icon: <FaChartBar />,
    level: 75,
    gradient: "from-yellow-400 to-amber-500",
  },
  {
    name: "Oracle Cloud",
    icon: <FaCloud />,
    level: 70,
    gradient: "from-red-500 to-orange-500",
  },
  {
    name: "Git",
    icon: <FaGitAlt />,
    level: 85,
    gradient: "from-orange-500 to-red-600",
  },
  {
    name: "HTML",
    icon: <FaHtml5 />,
    level: 90,
    gradient: "from-orange-400 to-red-500",
  },
  {
    name: "CSS",
    icon: <FaCss3Alt />,
    level: 85,
    gradient: "from-blue-400 to-blue-600",
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0 },
};

const TechStack = () => {
  return (
    <motion.section
      initial="hidden"
      whileInView="visible"
      viewport={{ once: false, amount: 0.2 }} // 🔥 re-animates
      variants={containerVariants}
      className="py-24 px-6 bg-gradient-to-br from-white via-slate-50 to-sky-50"
    >
      <div className="max-w-7xl mx-auto">
        <motion.h2
          variants={fadeUp}
          transition={{ duration: 0.6 }}
          className="text-4xl font-bold text-center"
        >
          <span className="text-orange-500">Technical Skills</span>
        </motion.h2>

        <motion.p
          variants={fadeUp}
          transition={{ duration: 0.6 }}
          className="text-center text-gray-600 mt-4 max-w-2xl mx-auto"
        >
          Technologies I use to build scalable fullstack and data-driven
          applications.
        </motion.p>

        <motion.div
          variants={containerVariants}
          className="mt-16 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6"
        >
          {skills.map((skill, index) => (
            <motion.div
              key={index}
              variants={fadeUp}
              transition={{ duration: 0.5 }}
              className="bg-white/70 backdrop-blur-md p-6 rounded-2xl 
              border border-gray-200 shadow-md 
              hover:border-orange-400 hover:shadow-xl 
              hover:-translate-y-2 transition-all duration-300"
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="text-2xl text-orange-500">{skill.icon}</div>
                <h3 className="text-sm font-semibold text-gray-800">
                  {skill.name}
                </h3>
              </div>

              <div className="flex justify-between items-center mb-2">
                <span className="text-xs text-gray-500">Proficiency</span>
                <span className="text-sm font-semibold text-gray-800">
                  {skill.level}%
                </span>
              </div>

              {/* Animated Progress Bar */}
              <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: `${skill.level}%` }}
                  viewport={{ once: false }}
                  transition={{ duration: 1 }}
                  className={`h-full bg-gradient-to-r ${skill.gradient}`}
                />
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </motion.section>
  );
};

export default TechStack;
