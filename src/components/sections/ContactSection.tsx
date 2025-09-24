import React from 'react';
import ContactForm from '@/components/forms/ContactForm';
import { motion } from 'framer-motion';
import { MapPin, Mail, Phone } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

const ContactSection: React.FC = () => {
  return (
    <motion.section
      className="py-16 bg-gradient-to-br from-gray-50 to-white"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Contact Us</h2>
          <p className="text-lg text-gray-600">
            Have questions? We're here to help! Reach out to us via the contact form or using the details below.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <Card className="bg-white shadow-lg">
            <CardHeader>
              <CardTitle className="text-xl text-yellow-600">Our Contact Details</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center mb-4">
                <MapPin className="w-6 h-6 text-yellow-600 mr-4" />
                <p className="text-gray-700">123 Clean Street, Kowloon, Hong Kong</p>
              </div>
              <div className="flex items-center mb-4">
                <Mail className="w-6 h-6 text-yellow-600 mr-4" />
                <p className="text-gray-700">support@clicknwash.hk</p>
              </div>
              <div className="flex items-center">
                <Phone className="w-6 h-6 text-yellow-600 mr-4" />
                <p className="text-gray-700">+852 1234 5678</p>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-white shadow-lg">
            <CardHeader>
              <CardTitle className="text-xl text-yellow-600">Send Us a Message</CardTitle>
            </CardHeader>
            <CardContent>
              <ContactForm />
            </CardContent>
          </Card>
        </div>
      </div>
    </motion.section>
  );
};

export default ContactSection;