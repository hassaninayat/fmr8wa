import React from 'react';
import { Label as RadixLabel } from "@/components/ui/label";
import { motion } from "framer-motion";

interface LabelProps extends React.ComponentPropsWithoutRef<typeof RadixLabel> {
  htmlFor: string;
  children: React.ReactNode;
}

const Label: React.FC<LabelProps> = ({ htmlFor, children, ...props }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      <RadixLabel
        htmlFor={htmlFor}
        className="block text-sm font-medium text-gray-700"
        {...props}
      >
        {children}
      </RadixLabel>
    </motion.div>
  );
};

export default Label;