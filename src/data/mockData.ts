import { StaticImageData } from "next/image";

interface Service {
  id: number;
  title: string;
  description: string;
  price: string;
  image: StaticImageData;
}

interface Testimonial {
  id: number;
  name: string;
  feedback: string;
  image: StaticImageData;
}

interface FAQ {
  id: number;
  question: string;
  answer: string;
}

export const services: Service[] = [
  {
    id: 1,
    title: "Premium Car Wash",
    description: "Experience our top-notch car wash service that leaves your car sparkling clean with a lasting shine.",
    price: "HKD 200",
    image: "/images/premium-car-wash.jpg",
  },
  {
    id: 2,
    title: "Interior Detailing",
    description: "Comprehensive interior detailing service to ensure your car's interior is spotless and refreshed.",
    price: "HKD 300",
    image: "/images/interior-detailing.jpg",
  },
  {
    id: 3,
    title: "Engine Cleaning",
    description: "Thorough engine cleaning to remove grime and enhance the performance of your vehicle.",
    price: "HKD 250",
    image: "/images/engine-cleaning.jpg",
  },
];

export const testimonials: Testimonial[] = [
  {
    id: 1,
    name: "John Doe",
    feedback: "ClicknWash provided exceptional service. My car looks brand new!",
    image: "/images/testimonial-john.jpg",
  },
  {
    id: 2,
    name: "Jane Smith",
    feedback: "The team at ClicknWash is professional and efficient. Highly recommend!",
    image: "/images/testimonial-jane.jpg",
  },
  {
    id: 3,
    name: "Michael Lee",
    feedback: "Great attention to detail. My go-to car wash service in Hong Kong.",
    image: "/images/testimonial-michael.jpg",
  },
];

export const faqs: FAQ[] = [
  {
    id: 1,
    question: "What are your operating hours?",
    answer: "We operate from 8 AM to 8 PM, Monday to Sunday.",
  },
  {
    id: 2,
    question: "Do you offer mobile car wash services?",
    answer: "Yes, we offer mobile car wash services across Hong Kong.",
  },
  {
    id: 3,
    question: "Can I book an appointment online?",
    answer: "Yes, you can easily book an appointment through our website or app.",
  },
];

export default {
  services,
  testimonials,
  faqs,
};