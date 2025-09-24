import React from "react";
import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from "@/components/ui/accordion";
import { motion } from "framer-motion";

const FAQsSection = () => {
  const faqData = [
    {
      question: "What services does ClicknWash offer?",
      answer: "We offer a range of car wash services including exterior wash, interior cleaning, waxing, and detailing using eco-friendly products.",
    },
    {
      question: "How can I book a service?",
      answer: "You can book a service through our website or mobile app. Simply select your preferred service and schedule a time that suits you.",
    },
    {
      question: "What are your operating hours?",
      answer: "We operate from 8 AM to 8 PM, Monday to Sunday, ensuring convenience for all our customers.",
    },
    {
      question: "Do you offer any discounts?",
      answer: "Yes, we offer seasonal discounts and loyalty programs for our regular customers. Keep an eye on our promotions page for the latest offers.",
    },
    {
      question: "Where is ClicknWash located?",
      answer: "We are based in Hong Kong, providing our services across the city with multiple service points for easy access.",
    },
  ];

  return (
    <motion.section
      className="py-16 px-4 bg-gradient-to-br from-white to-yellow-50"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <div className="max-w-4xl mx-auto">
        <h2 className="text-3xl font-bold text-gray-800 mb-8 text-center">Frequently Asked Questions</h2>
        <Accordion type="single" collapsible>
          {faqData.map((faq, index) => (
            <AccordionItem key={index} value={`item-${index}`}>
              <AccordionTrigger className="text-lg font-semibold text-yellow-600 hover:text-yellow-700">
                {faq.question}
              </AccordionTrigger>
              <AccordionContent className="text-gray-600 bg-white p-4 rounded-md shadow-md">
                {faq.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </motion.section>
  );
};

export default FAQsSection;