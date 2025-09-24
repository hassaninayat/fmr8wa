import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Star, Shield, Users } from "lucide-react";

const servicesData = [
  {
    name: "Premium Car Wash",
    description:
      "Experience our top-notch car wash service using eco-friendly products and state-of-the-art equipment.",
    icon: <Star className="w-8 h-8 text-yellow-500" />,
  },
  {
    name: "Interior Detailing",
    description:
      "Comprehensive interior cleaning with attention to every detail, ensuring a fresh and hygienic cabin.",
    icon: <Shield className="w-8 h-8 text-yellow-500" />,
  },
  {
    name: "Exterior Polishing",
    description:
      "Restore your car's shine and protect its paint with our professional polishing services.",
    icon: <Users className="w-8 h-8 text-yellow-500" />,
  },
];

const ServicesSection = () => {
  return (
    <section
      id="services"
      className="py-16 bg-white text-gray-800"
    >
      <motion.div
        className="container mx-auto px-6"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
      >
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4">Our Services</h2>
          <p className="text-gray-600">
            Discover the best car wash services in Hong Kong tailored to meet
            your needs.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {servicesData.map((service, index) => (
            <motion.div
              key={index}
              className="flex justify-center"
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.3 }}
            >
              <Card className="w-full max-w-sm bg-white shadow-lg rounded-lg border border-gray-200">
                <CardHeader className="flex items-center justify-center p-4">
                  {service.icon}
                </CardHeader>
                <CardContent className="p-6">
                  <CardTitle className="text-xl font-semibold mb-2">
                    {service.name}
                  </CardTitle>
                  <p className="text-gray-700">{service.description}</p>
                </CardContent>
                <div className="p-4 flex justify-center">
                  <Badge className="bg-yellow-500 text-white px-3 py-1 rounded-full">
                    Popular
                  </Badge>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
};

export default ServicesSection;