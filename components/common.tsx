
import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost';
  children: React.ReactNode;
}

export const Button: React.FC<ButtonProps> = ({ variant = 'primary', children, className, ...props }) => {
  const baseClasses = 'w-full font-bold py-3 px-4 rounded-lg transition-transform transform active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed';
  const variantClasses = {
    primary: 'bg-brand-secondary hover:bg-emerald-500 text-white',
    secondary: 'bg-brand-gray hover:bg-gray-600 text-white',
    ghost: 'bg-transparent border-2 border-brand-gray hover:bg-brand-gray text-white',
  };
  return (
    <button className={`${baseClasses} ${variantClasses[variant]} ${className}`} {...props}>
      {children}
    </button>
  );
};

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
}

export const Input: React.FC<InputProps> = ({ label, id, ...props }) => {
  return (
    <div className="w-full">
      <label htmlFor={id} className="block mb-2 text-sm font-medium text-gray-300">{label}</label>
      <input
        id={id}
        className="bg-brand-gray border border-gray-600 text-white text-sm rounded-lg focus:ring-brand-secondary focus:border-brand-secondary block w-full p-3"
        {...props}
      />
    </div>
  );
};
