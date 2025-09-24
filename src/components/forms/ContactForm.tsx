import React from 'react';
import { useForm } from '@/hooks/useForm';
import FormInput from '@/components/forms/FormInput';
import FormTextarea from '@/components/forms/FormTextarea';
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";

const ContactForm: React.FC = () => {
  const { values, handleChange, handleSubmit, errors } = useForm({
    initialValues: {
      name: '',
      email: '',
      message: ''
    },
    onSubmit: (values) => {
      console.log('Form submitted:', values);
      // Here you can handle the form submission, e.g., send the data to your backend
    },
    validate: (values) => {
      const errors: Record<string, string> = {};
      if (!values.name) errors.name = 'Name is required';
      if (!values.email) errors.email = 'Email is required';
      if (!values.message) errors.message = 'Message is required';
      return errors;
    }
  });

  return (
    <motion.form 
      onSubmit={handleSubmit} 
      className="bg-white p-6 rounded-lg shadow-md max-w-lg mx-auto mt-8 space-y-4"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <h2 className="text-2xl font-bold mb-4 text-yellow-500">Contact Us</h2>
      <FormInput
        name="name"
        label="Name"
        value={values.name}
        onChange={handleChange}
        error={errors.name}
        placeholder="Your Name"
        className="border border-gray-300 rounded px-4 py-2 w-full"
      />
      <FormInput
        name="email"
        label="Email"
        type="email"
        value={values.email}
        onChange={handleChange}
        error={errors.email}
        placeholder="Your Email"
        className="border border-gray-300 rounded px-4 py-2 w-full"
      />
      <FormTextarea
        name="message"
        label="Message"
        value={values.message}
        onChange={handleChange}
        error={errors.message}
        placeholder="Your Message"
        className="border border-gray-300 rounded px-4 py-2 w-full"
      />
      <Button
        type="submit"
        className="bg-yellow-500 text-white px-6 py-2 rounded hover:bg-yellow-600 transition-all duration-300 ease-in-out"
      >
        Send Message
      </Button>
    </motion.form>
  );
};

export default ContactForm;