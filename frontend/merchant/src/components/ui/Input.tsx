
import React from 'react';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
  error?: string;
  prefix?: string;
}

export const Input: React.FC<InputProps> = ({ label, error, prefix, className, ...props }) => {
  return (
    <div className="w-full mb-4">
      <label className="block text-sm font-bold text-deep-obsidian mb-2 font-heading">
        {label}
      </label>
      <div className="relative">
        {prefix && (
            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 font-bold">
                {prefix}
            </span>
        )}
        <input
          className={`w-full bg-slate-50 border-2 rounded-xl px-4 py-3 text-lg font-bold text-deep-obsidian outline-none transition
            focus:border-safety-blue focus:bg-white placeholder:text-slate-400
            ${error ? 'border-red-500' : 'border-slate-200'}
            ${prefix ? 'pl-16' : ''}
            ${className || ''}
          `}
          style={{ minHeight: '56px' }} 
          {...props}
        />
      </div>
      {error && <p className="text-red-500 text-xs mt-1 font-bold">{error}</p>}
    </div>
  );
};
