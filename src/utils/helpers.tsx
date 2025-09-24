import React from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

interface CnProps {
  title: string;
  description: string;
  buttonText: string;
  onButtonClick: () => void;
}

const Cn: React.FC<CnProps> = ({ title, description, buttonText, onButtonClick }) => {
  return (
    <div className="flex flex-col items-center justify-center p-6 bg-gradient-to-br from-white to-yellow-100 shadow-md rounded-lg border border-gray-200 max-w-md mx-auto my-8">
      <Card className="w-full">
        <CardHeader>
          <CardTitle className="text-lg font-semibold text-gray-900">{title}</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-gray-700 mb-4">{description}</p>
          <Button
            className="bg-yellow-500 text-white px-4 py-2 rounded shadow hover:bg-yellow-600 transition duration-300"
            onClick={onButtonClick}
            aria-label={buttonText}
          >
            {buttonText}
          </Button>
        </CardContent>
      </Card>
    </div>
  );
};

export default Cn;