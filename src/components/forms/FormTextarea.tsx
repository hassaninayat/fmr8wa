import React from 'react';
import { useForm } from '@/hooks/useForm';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';

interface FormTextareaProps {
  label: string;
  name: string;
  required?: boolean;
  placeholder?: string;
}

const FormTextarea: React.FC<FormTextareaProps> = ({ label, name, required = false, placeholder }) => {
  const { register, errors } = useForm();

  return (
    <div className="mb-4">
      <Label htmlFor={name} className="block text-gray-700 font-medium mb-2">
        {label}
      </Label>
      <Textarea
        id={name}
        {...register(name, { required })}
        placeholder={placeholder}
        className={`w-full px-3 py-2 border ${
          errors[name] ? 'border-red-500' : 'border-gray-300'
        } rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-yellow-500 transition duration-200`}
        aria-invalid={errors[name] ? 'true' : 'false'}
      />
      {errors[name] && (
        <span className="text-red-500 text-sm mt-1" role="alert">
          This field is required
        </span>
      )}
    </div>
  );
};

export default FormTextarea;