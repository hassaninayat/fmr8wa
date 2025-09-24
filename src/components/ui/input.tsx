import React from 'react';
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
  error?: string;
}

const Input: React.FC<InputProps> = ({ label, error, ...props }) => {
  return (
    <div className="flex flex-col space-y-2">
      <label className="text-gray-700 font-semibold">{label}</label>
      <Card className="flex items-center p-2 border border-gray-300 rounded-md shadow-sm focus-within:ring-2 focus-within:ring-yellow-500">
        <input
          className="flex-1 bg-transparent outline-none text-gray-900 placeholder-gray-400"
          {...props}
        />
        {props.type === 'password' && (
          <Button variant="ghost" size="icon" aria-label="Toggle password visibility">
            <Eye className="text-gray-500" />
          </Button>
        )}
      </Card>
      {error && <span className="text-red-500 text-sm">{error}</span>}
    </div>
  );
};

export default Input;