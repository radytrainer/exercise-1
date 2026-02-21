import { ChangeEvent, ReactNode } from 'react';
import { ChevronsUpDown } from 'lucide-react';

type SelectOption = { value: string; label: string };

interface CardProps {
  children: ReactNode;
  className?: string;
}

export const Card = ({ children, className = '' }: CardProps) => (
  <div className={`bg-white dark:bg-slate-900 shadow-2xl rounded-2xl overflow-hidden ${className}`}>
    {children}
  </div>
);

interface InputProps {
  type: string;
  name: string;
  placeholder: string;
  value: string;
  required?: boolean;
  onChange: (e: ChangeEvent<HTMLInputElement>) => void;
}

export const Input = ({ type, name, placeholder, value, required, onChange }: InputProps) => (
  <input
    type={type}
    name={name}
    placeholder={placeholder}
    required={required}
    value={value}
    onChange={onChange}
    className="w-full px-4 py-3 rounded border border-slate-300 dark:border-slate-700 dark:bg-slate-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all placeholder-slate-500 dark:placeholder-slate-400"
  />
);

interface SelectProps {
  name: string;
  value: string;
  required?: boolean;
  onChange: (e: ChangeEvent<HTMLSelectElement>) => void;
  options: SelectOption[];
  placeholder: string;
}

export const Select = ({ name, value, required, onChange, options, placeholder }: SelectProps) => (
  <div className="relative">
    <select
      name={name}
      required={required}
      value={value}
      onChange={onChange}
      className="w-full px-4 py-3 rounded border border-slate-300 dark:border-slate-700 dark:bg-slate-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all appearance-none cursor-pointer placeholder-slate-500 dark:placeholder-slate-400"
    >
      <option value="" disabled>
        {placeholder}
      </option>
      {options.map((opt) => (
        <option key={opt.value} value={opt.value}>
          {opt.label}
        </option>
      ))}
    </select>
    <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-3 text-slate-500">
      <ChevronsUpDown className="w-5 h-5" />
    </div>
  </div>
);

interface RadioProps {
  name: string;
  value: string;
  checked: boolean;
  label: string;
  onChange: (e: ChangeEvent<HTMLInputElement>) => void;
}

export const Radio = ({ name, value, checked, label, onChange }: RadioProps) => (
  <label className="inline-flex items-center cursor-pointer group">
    <input
      type="radio"
      name={name}
      value={value}
      checked={checked}
      onChange={onChange}
      className="form-radio h-5 w-5 text-primary border-slate-300 dark:border-slate-700 focus:ring-primary bg-white dark:bg-slate-800"
    />
    <span className="ml-2 text-lg text-slate-700 dark:text-slate-300 group-hover:text-primary transition-colors">
      {label}
    </span>
  </label>
);

type ButtonType = 'button' | 'submit';

interface ButtonProps {
  type?: ButtonType;
  children: ReactNode;
  onClick?: () => void;
  className?: string;
}

export const Button = ({ type = 'button', children, onClick, className = '' }: ButtonProps) => (
  <button
    type={type}
    onClick={onClick}
    className={`bg-primary hover:bg-blue-700 text-white font-semibold py-3 px-12 rounded-full shadow-md hover:shadow-lg transform active:scale-95 transition-all duration-200 text-lg ${className}`}
  >
    {children}
  </button>
);
