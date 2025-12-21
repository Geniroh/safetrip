
import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline';
  fullWidth?: boolean;
}

export const Button: React.FC<ButtonProps> = ({ 
  children, 
  variant = 'primary', 
  fullWidth = false, 
  className,
  ...props 
}) => {
  const baseStyles = "px-6 py-4 rounded-xl font-bold text-lg transition transform active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed font-heading flex items-center justify-center";
  
  const variants = {
    primary: "bg-safety-blue text-white shadow-lg shadow-blue-200 hover:bg-safety-blue-hover",
    secondary: "bg-caution-yellow text-deep-obsidian hover:brightness-105",
    outline: "bg-transparent border-2 border-slate-200 text-deep-obsidian hover:bg-slate-50"
  };

  return (
    <button 
      className={`${baseStyles} ${variants[variant]} ${fullWidth ? 'w-full' : ''} ${className || ''}`}
      {...props}
    >
      {children}
    </button>
  );
};
