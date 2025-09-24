import { ReactNode } from "react";

// Type definitions for data structures

// Type for service details
export type Service = {
  id: string;
  title: string;
  description: string;
  price: number;
  image: string;
};

// Type for customer testimonials
export type Testimonial = {
  id: string;
  name: string;
  feedback: string;
  avatar: string;
};

// Type for FAQs
export type FAQ = {
  question: string;
  answer: string;
};

// Type for form fields in the contact form
export type FormField = {
  name: string;
  type: string;
  placeholder: string;
  required: boolean;
};

// Type for contact information
export type ContactInfo = {
  phone: string;
  email: string;
  address: string;
};

// Type for social media links
export type SocialLink = {
  platform: string;
  url: string;
};

// Type for navigation menu items
export type NavItem = {
  label: string;
  href: string;
};

// Type for children components
export type ChildrenProps = {
  children: ReactNode;
};

// Type for booking details
export type BookingDetails = {
  date: string;
  time: string;
  serviceId: string;
};

export default {};