import React from 'react';
import { motion } from 'framer-motion';
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { useForm } from '@/hooks/useForm';

const BookingSection: React.FC = () => {
  const { formState, handleChange, handleSubmit } = useForm({
    name: '',
    phone: '',
    email: '',
    service: '',
    message: '',
  });

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    handleSubmit();
    // Submit form logic
  };

  return (
    <motion.section
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="py-16 bg-gradient-to-br from-gray-50 to-white shadow-md"
    >
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-bold text-center text-yellow-600 mb-8">Book Your Car Wash</h2>
        <form onSubmit={handleFormSubmit} className="max-w-lg mx-auto bg-white p-8 rounded-lg shadow-lg backdrop-blur-md border border-white/20">
          <div className="mb-6">
            <Input
              type="text"
              placeholder="Your Name"
              className="w-full"
              value={formState.name}
              onChange={handleChange('name')}
              required
            />
          </div>
          <div className="mb-6">
            <Input
              type="tel"
              placeholder="Your Phone"
              className="w-full"
              value={formState.phone}
              onChange={handleChange('phone')}
              required
            />
          </div>
          <div className="mb-6">
            <Input
              type="email"
              placeholder="Your Email"
              className="w-full"
              value={formState.email}
              onChange={handleChange('email')}
              required
            />
          </div>
          <div className="mb-6">
            <Input
              type="text"
              placeholder="Service Required"
              className="w-full"
              value={formState.service}
              onChange={handleChange('service')}
              required
            />
          </div>
          <div className="mb-6">
            <Textarea
              placeholder="Additional Message"
              className="w-full"
              value={formState.message}
              onChange={handleChange('message')}
            />
          </div>
          <div className="text-center">
            <Button type="submit" className="bg-yellow-600 text-white hover:bg-yellow-500 transition-all duration-300 ease-in-out">
              Book Now
            </Button>
          </div>
        </form>
      </div>
    </motion.section>
  );
};

export default BookingSection;