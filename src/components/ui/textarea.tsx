import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

interface TextareaProps {
  label: string;
  placeholder: string;
  rows?: number;
  maxLength?: number;
  onChange?: (e: React.ChangeEvent<HTMLTextAreaElement>) => void;
}

const CustomTextarea: React.FC<TextareaProps> = ({
  label,
  placeholder,
  rows = 4,
  maxLength = 500,
  onChange
}) => {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.1
  });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="p-4"
    >
      <Card className="bg-white shadow-md rounded-lg">
        <CardHeader className="bg-gradient-to-r from-yellow-400 to-yellow-500 text-white py-2 px-4 rounded-t-lg">
          <CardTitle>{label}</CardTitle>
        </CardHeader>
        <CardContent className="p-4">
          <Textarea
            placeholder={placeholder}
            rows={rows}
            maxLength={maxLength}
            onChange={onChange}
            className="w-full border-gray-200 focus:border-yellow-500 rounded-md focus:outline-none focus:ring focus:ring-yellow-400 transition ease-in-out duration-300"
            aria-label={label}
          />
          <div className="flex justify-end mt-2">
            <Button className="bg-yellow-500 text-white hover:bg-yellow-600 transition ease-in-out duration-300">
              Submit
            </Button>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
};

export default CustomTextarea;