import React from "react";
import { motion } from "framer-motion";

interface ContainerProps {
  children: React.ReactNode;
  className?: string;
}

const Container: React.FC<ContainerProps> = ({ children, className = "" }) => {
  return (
    <motion.div
      className={`container mx-auto px-4 sm:px-6 lg:px-8 py-8 ${className} bg-gradient-to-br from-white to-gray-50 border border-white/20 backdrop-blur-sm shadow-lg`}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      {children}
    </motion.div>
  );
};

export default Container;