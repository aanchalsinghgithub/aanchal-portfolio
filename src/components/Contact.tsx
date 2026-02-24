import React from "react";
import { motion } from "framer-motion";
import { FaLinkedin, FaGithub } from "react-icons/fa";

const fadeUp = {
  hidden: { opacity: 0, y: 60 },
  visible: { opacity: 1, y: 0 },
};

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.2,
    },
  },
};

function Contact() {
  return (
    <motion.section
      id="contact"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: false, amount: 0.2 }} // 🔥 re-animates every time
      variants={containerVariants}
      className="py-24 px-6 text-center"
    >
      <motion.h2
        variants={fadeUp}
        transition={{ duration: 0.6 }}
        className="text-3xl font-semibold mb-6 text-white"
      >
        Contact
      </motion.h2>

      <motion.p
        variants={fadeUp}
        transition={{ duration: 0.6 }}
        className="text-gray-400 mb-6"
      >
        Let’s build scalable backend systems and data-driven solutions.
      </motion.p>

      <motion.div
        variants={containerVariants}
        className="flex justify-center gap-6 text-2xl mb-6 text-gray-400"
      >
        <motion.a
          variants={fadeUp}
          href="https://linkedin.com/in/aanchalsingh02"
          target="_blank"
          rel="noopener noreferrer"
          className="hover:text-blue-500 transition hover:scale-110"
        >
          <FaLinkedin />
        </motion.a>

        <motion.a
          variants={fadeUp}
          href="https://github.com/aanchalsinghgithub"
          target="_blank"
          rel="noopener noreferrer"
          className="hover:text-white transition hover:scale-110"
        >
          <FaGithub />
        </motion.a>
      </motion.div>

      <motion.p
        variants={fadeUp}
        transition={{ duration: 0.6 }}
        className="text-gray-500"
      >
        aanchalsingh02022003@gmail.com
      </motion.p>
    </motion.section>
  );
}

export default Contact;
