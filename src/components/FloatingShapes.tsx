import { motion } from "framer-motion";

const FloatingShapes = () => {
  return (
    <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
      {/* Top Left Ball (Blue) */}
      <motion.div
        animate={{ y: [0, 15, 0], x: [0, 10, 0] }}
        transition={{ duration: 8, repeat: Infinity }}
        className="absolute top-0 left-0 w-44 h-44 bg-blue-300 rounded-full blur-3xl opacity-20"
      />

      {/* Bottom Right Ball (Green) */}
      <motion.div
        animate={{ y: [0, -15, 0], x: [0, -10, 0] }}
        transition={{ duration: 10, repeat: Infinity }}
        className="absolute bottom-0 right-0 w-48 h-48 bg-green-300 rounded-full blur-3xl opacity-20"
      />
    </div>
  );
};

export default FloatingShapes;
