import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useInView } from "react-intersection-observer";

const AboutSection = () => {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <motion.section
      ref={ref}
      className="bg-gradient-to-br from-gray-50 to-white py-16"
      initial={{ opacity: 0, y: 50 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5 }}
    >
      <div className="container mx-auto px-4">
        <Card className="backdrop-blur-md bg-white/10 border border-white/20 shadow-xl">
          <CardHeader className="text-center">
            <CardTitle className="text-3xl font-bold text-yellow-600">
              About ClicknWash
            </CardTitle>
          </CardHeader>
          <CardContent className="mt-4 space-y-6 text-gray-700">
            <p>
              At ClicknWash, we take pride in delivering premium car wash
              services right at your doorstep in Hong Kong. Established in 2010,
              our mission has always been to provide convenient, eco-friendly,
              and exceptional car cleaning services to car owners.
            </p>
            <p>
              Our team is committed to ensuring that your car receives the
              highest level of care and attention. We use state-of-the-art
              equipment and environmentally safe products to guarantee a
              spotless finish every time.
            </p>
            <div className="flex justify-center">
              <img
                src="/images/car-wash-team.jpg"
                alt="ClicknWash Team"
                className="rounded-lg shadow-md"
              />
            </div>
          </CardContent>
        </Card>
      </div>
    </motion.section>
  );
};

export default AboutSection;