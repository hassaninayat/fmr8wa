import React from 'react';
import { NavigationMenu, NavigationMenuList, NavigationMenuItem, NavigationMenuLink, NavigationMenuTrigger, NavigationMenuContent, NavigationMenuViewport, NavigationMenuIndicator } from "@/components/ui/navigation-menu";
import { motion } from 'framer-motion';

interface NavigationMenuItemProps {
  title: string;
  href: string;
  description: string;
}

const menuItems: NavigationMenuItemProps[] = [
  { title: 'Home', href: '#home', description: 'Return to the main page' },
  { title: 'About Us', href: '#about', description: 'Learn more about ClicknWash' },
  { title: 'Services', href: '#services', description: 'Explore our car wash services' },
  { title: 'Testimonials', href: '#testimonials', description: 'Read what our customers say' },
  { title: 'Contact', href: '#contact', description: 'Get in touch with us' },
  { title: 'FAQs', href: '#faqs', description: 'Frequently asked questions' },
];

const NavigationMenuListComponent: React.FC = () => {
  return (
    <NavigationMenu className="relative bg-white/90 backdrop-blur-md border border-white/20 shadow-md rounded-lg">
      <NavigationMenuList className="flex justify-around p-4">
        {menuItems.map((item, index) => (
          <NavigationMenuItem key={index} className="group">
            <NavigationMenuTrigger className="flex flex-col items-center justify-center text-yellow-600 hover:text-yellow-700 transition-colors duration-200">
              {item.title}
            </NavigationMenuTrigger>
            <NavigationMenuContent className="absolute top-full left-0 mt-2 p-2 bg-white shadow-lg rounded-md">
              <p className="text-sm text-gray-700">{item.description}</p>
            </NavigationMenuContent>
          </NavigationMenuItem>
        ))}
      </NavigationMenuList>
      <NavigationMenuViewport className="absolute inset-x-0 top-full mt-2">
        <NavigationMenuIndicator className="absolute top-0 w-full h-1 bg-yellow-600 transition-transform duration-300" />
      </NavigationMenuViewport>
    </NavigationMenu>
  );
};

export default NavigationMenuListComponent;