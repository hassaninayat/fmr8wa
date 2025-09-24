import React from 'react';
import { motion } from 'framer-motion';
import classNames from 'classnames';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'default' | 'destructive' | 'outline' | 'secondary' | 'ghost' | 'link';
  size?: 'default' | 'sm' | 'lg' | 'icon';
  asChild?: boolean;
}

const Button: React.FC<ButtonProps> = ({
  variant = 'default',
  size = 'default',
  className,
  children,
  ...props
}) => {
  const buttonClasses = classNames(
    'inline-flex items-center justify-center transition-all duration-300 ease-in-out',
    {
      'px-4 py-2 text-sm font-medium rounded-md': size === 'default',
      'px-3 py-1 text-xs font-medium rounded-md': size === 'sm',
      'px-5 py-3 text-lg font-medium rounded-md': size === 'lg',
      'p-2': size === 'icon',
    },
    {
      'bg-yellow-500 text-white hover:bg-yellow-600': variant === 'default',
      'bg-red-500 text-white hover:bg-red-600': variant === 'destructive',
      'border border-yellow-500 text-yellow-500 hover:bg-yellow-50': variant === 'outline',
      'bg-gray-100 text-gray-800 hover:bg-gray-200': variant === 'secondary',
      'bg-transparent text-gray-800 hover:bg-gray-100': variant === 'ghost',
      'text-yellow-500 hover:underline': variant === 'link',
    },
    'focus:outline-none focus-visible:ring focus-visible:ring-opacity-75',
    'focus-visible:ring-yellow-400',
    className
  );

  return (
    <motion.button
      whileHover={{ scale: 1.05 }}
      className={buttonClasses}
      {...props}
    >
      {children}
    </motion.button>
  );
};

export default Button;