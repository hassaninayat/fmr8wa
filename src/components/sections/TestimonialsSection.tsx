import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { motion } from "framer-motion";

const testimonials = [
  {
    name: "John Doe",
    quote:
      "ClicknWash provides the best car wash service I've ever experienced. My car looks brand new every time!",
    photo: "https://via.placeholder.com/150",
  },
  {
    name: "Jane Smith",
    quote:
      "Amazing service and very convenient. I love the ease of booking and the quality of the wash.",
    photo: "https://via.placeholder.com/150",
  },
  {
    name: "Mark Lee",
    quote:
      "Professional and thorough. ClicknWash is my go-to for all my car cleaning needs in Hong Kong.",
    photo: "https://via.placeholder.com/150",
  },
];

const TestimonialsSection: React.FC = () => {
  return (
    <section className="py-16 bg-gradient-to-br from-gray-50 to-white">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl font-bold text-gray-800 mb-4">
            What Our Customers Say
          </h2>
          <p className="text-gray-600">
            We value our customers' feedback and strive to provide the best
            service possible.
          </p>
        </motion.div>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3, delay: index * 0.2 }}
            >
              <Card className="shadow-md border border-gray-200">
                <CardHeader className="flex items-center space-x-4 p-6">
                  <Avatar>
                    <AvatarImage src={testimonial.photo} alt={testimonial.name} />
                    <AvatarFallback>{testimonial.name.charAt(0)}</AvatarFallback>
                  </Avatar>
                  <div>
                    <CardTitle className="text-lg font-bold text-gray-800">
                      {testimonial.name}
                    </CardTitle>
                  </div>
                </CardHeader>
                <CardContent className="p-6">
                  <p className="text-gray-600">{testimonial.quote}</p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;