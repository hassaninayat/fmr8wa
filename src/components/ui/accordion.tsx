import React from 'react';
import { Accordion as RadixAccordion, AccordionItem as RadixAccordionItem, AccordionTrigger as RadixAccordionTrigger, AccordionContent as RadixAccordionContent } from '@radix-ui/react-accordion';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";

interface AccordionProps {
  items: AccordionItemProps[];
}

interface AccordionItemProps {
  id: string;
  question: string;
  answer: string;
}

const Accordion: React.FC<AccordionProps> = ({ items }) => {
  return (
    <RadixAccordion type="single" collapsible>
      {items.map((item) => (
        <AccordionItem key={item.id} value={item.id}>
          <AccordionTrigger>{item.question}</AccordionTrigger>
          <AccordionContent>{item.answer}</AccordionContent>
        </AccordionItem>
      ))}
    </RadixAccordion>
  );
};

const AccordionItem: React.FC<{ value: string }> = ({ children, value }) => (
  <RadixAccordionItem value={value}>
    {children}
  </RadixAccordionItem>
);

const AccordionTrigger: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <RadixAccordionTrigger className="flex justify-between items-center p-4 bg-yellow-500 hover:bg-yellow-600 text-white rounded-md transition duration-300 ease-in-out focus:outline-none focus:ring-2 focus:ring-yellow-300">
    <motion.div whileHover={{ scale: 1.05 }} transition={{ duration: 0.2 }}>
      {children}
    </motion.div>
  </RadixAccordionTrigger>
);

const AccordionContent: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <RadixAccordionContent className="p-4 bg-white border-t border-gray-200">
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.5 }}>
      {children}
    </motion.div>
  </RadixAccordionContent>
);

// Example usage with dummy data
const faqItems = [
  {
    id: 'faq-1',
    question: 'What services do you offer?',
    answer: 'We offer a full range of car wash services including interior cleaning, exterior washing, waxing, and detailing.'
  },
  {
    id: 'faq-2',
    question: 'How long does a car wash take?',
    answer: 'A standard car wash typically takes 15-30 minutes. Detailed services may take longer depending on the package.'
  },
  {
    id: 'faq-3',
    question: 'Do you offer any discounts?',
    answer: 'Yes, we offer discounts on bulk washes and to our loyal customers. Please contact us for more details.'
  }
];

const FAQsAccordion = () => (
  <Card>
    <CardHeader>
      <CardTitle>Frequently Asked Questions</CardTitle>
    </CardHeader>
    <CardContent>
      <Accordion items={faqItems} />
    </CardContent>
  </Card>
);

export default FAQsAccordion;