import React from "react";
import { Button } from "@/components/ui/button";
import {
  Card as ShadcnCard,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
  CardFooter,
} from "@/components/ui/card";

interface CardProps {
  title: string;
  description: string;
  buttonLabel: string;
  onButtonClick: () => void;
}

const Card: React.FC<CardProps> = ({ title, description, buttonLabel, onButtonClick }) => {
  return (
    <ShadcnCard className="max-w-sm mx-auto bg-white shadow-lg rounded-lg overflow-hidden transition-transform duration-300 hover:scale-105">
      <CardHeader className="bg-gradient-to-br from-yellow-400 to-yellow-500 p-4">
        <CardTitle className="text-white text-2xl">{title}</CardTitle>
        <CardDescription className="text-white/80">{description}</CardDescription>
      </CardHeader>
      <CardContent className="p-6">
        <p className="text-gray-700">Experience the best car wash service with ClicknWash. Our professional team ensures your car shines like new.</p>
      </CardContent>
      <CardFooter className="p-4 bg-gray-50 flex justify-end">
        <Button variant="secondary" onClick={onButtonClick} className="bg-yellow-500 text-white hover:bg-yellow-600">
          {buttonLabel}
        </Button>
      </CardFooter>
    </ShadcnCard>
  );
};

export default Card;