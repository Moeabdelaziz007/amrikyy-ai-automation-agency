'use client';

import { 
  createContext, 
  useContext, 
  useId, 
  forwardRef, 
  ReactNode,
  HTMLAttributes,
  InputHTMLAttributes,
  TextareaHTMLAttributes,
  SelectHTMLAttributes
} from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { AlertCircle, CheckCircle, Eye, EyeOff } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useState } from 'react';

// Form Context
interface FormContextValue {
  errors: Record<string, string>;
  touched: Record<string, boolean>;
  isSubmitting: boolean;
}

const FormContext = createContext<FormContextValue>({
  errors: {},
  touched: {},
  isSubmitting: false
});

// Form Root Component
interface FormProps extends HTMLAttributes<HTMLFormElement> {
  errors?: Record<string, string>;
  touched?: Record<string, boolean>;
  isSubmitting?: boolean;
  children: ReactNode;
}

export const Form = forwardRef<HTMLFormElement, FormProps>(
  ({ errors = {}, touched = {}, isSubmitting = false, className, children, ...props }, ref) => {
    return (
      <FormContext.Provider value={{ errors, touched, isSubmitting }}>
        <form
          ref={ref}
          className={cn("space-y-6", className)}
          {...props}
        >
          {children}
        </form>
      </FormContext.Provider>
    );
  }
);

Form.displayName = "Form";

// Form Field Container
interface FormFieldProps extends HTMLAttributes<HTMLDivElement> {
  name: string;
  label?: string;
  description?: string;
  required?: boolean;
  children: ReactNode;
}

export const FormField = forwardRef<HTMLDivElement, FormFieldProps>(
  ({ name, label, description, required, className, children, ...props }, ref) => {
    const { errors, touched } = useContext(FormContext);
    const hasError = errors[name] && touched[name];
    const fieldId = useId();

    return (
      <div ref={ref} className={cn("space-y-2", className)} {...props}>
        {label && (
          <label 
            htmlFor={fieldId}
            className="block text-sm font-medium text-white"
          >
            {label}
            {required && <span className="text-red-400 ml-1">*</span>}
          </label>
        )}
        
        {description && (
          <p className="text-sm text-gray-400">{description}</p>
        )}
        
        <div className="relative">
          {typeof children === 'function' 
            ? children({ fieldId, hasError, error: errors[name] })
            : children
          }
        </div>
        
        <AnimatePresence>
          {hasError && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="flex items-center gap-2 text-red-400 text-sm"
            >
              <AlertCircle className="w-4 h-4 flex-shrink-0" />
              <span>{errors[name]}</span>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    );
  }
);

FormField.displayName = "FormField";

// Input Component
interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  leftIcon?: ReactNode;
  rightIcon?: ReactNode;
  error?: boolean;
  success?: boolean;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ className, type, leftIcon, rightIcon, error, success, disabled, ...props }, ref) => {
    const [showPassword, setShowPassword] = useState(false);
    const { isSubmitting } = useContext(FormContext);
    
    const isPassword = type === 'password';
    const inputType = isPassword && showPassword ? 'text' : type;
    
    return (
      <div className="relative">
        {leftIcon && (
          <div className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400">
            {leftIcon}
          </div>
        )}
        
        <input
          type={inputType}
          className={cn(
            "flex h-12 w-full rounded-lg border bg-white/5 px-3 py-2 text-sm text-white placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-carbon-black disabled:cursor-not-allowed disabled:opacity-50 transition-all duration-200",
            leftIcon && "pl-10",
            (rightIcon || isPassword) && "pr-10",
            error 
              ? "border-red-500 focus:border-red-400 focus:ring-red-500/20" 
              : success
              ? "border-green-500 focus:border-green-400 focus:ring-green-500/20"
              : "border-white/10 focus:border-neon-green focus:ring-neon-green/20",
            className
          )}
          disabled={disabled || isSubmitting}
          ref={ref}
          {...props}
        />
        
        {isPassword && (
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-white transition-colors"
            tabIndex={-1}
          >
            {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
          </button>
        )}
        
        {rightIcon && !isPassword && (
          <div className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400">
            {rightIcon}
          </div>
        )}
        
        {success && (
          <div className="absolute right-3 top-1/2 transform -translate-y-1/2 text-green-400">
            <CheckCircle className="w-4 h-4" />
          </div>
        )}
      </div>
    );
  }
);

Input.displayName = "Input";

// Textarea Component
interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  error?: boolean;
  success?: boolean;
  resize?: boolean;
}

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ className, error, success, resize = true, disabled, ...props }, ref) => {
    const { isSubmitting } = useContext(FormContext);
    
    return (
      <textarea
        className={cn(
          "flex min-h-[80px] w-full rounded-lg border bg-white/5 px-3 py-2 text-sm text-white placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-carbon-black disabled:cursor-not-allowed disabled:opacity-50 transition-all duration-200",
          !resize && "resize-none",
          error 
            ? "border-red-500 focus:border-red-400 focus:ring-red-500/20" 
            : success
            ? "border-green-500 focus:border-green-400 focus:ring-green-500/20"
            : "border-white/10 focus:border-neon-green focus:ring-neon-green/20",
          className
        )}
        disabled={disabled || isSubmitting}
        ref={ref}
        {...props}
      />
    );
  }
);

Textarea.displayName = "Textarea";

// Select Component
interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
  error?: boolean;
  success?: boolean;
  placeholder?: string;
  options: Array<{ value: string; label: string; disabled?: boolean }>;
}

export const Select = forwardRef<HTMLSelectElement, SelectProps>(
  ({ className, error, success, placeholder, options, disabled, ...props }, ref) => {
    const { isSubmitting } = useContext(FormContext);
    
    return (
      <select
        className={cn(
          "flex h-12 w-full rounded-lg border bg-white/5 px-3 py-2 text-sm text-white focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-carbon-black disabled:cursor-not-allowed disabled:opacity-50 transition-all duration-200",
          error 
            ? "border-red-500 focus:border-red-400 focus:ring-red-500/20" 
            : success
            ? "border-green-500 focus:border-green-400 focus:ring-green-500/20"
            : "border-white/10 focus:border-neon-green focus:ring-neon-green/20",
          className
        )}
        disabled={disabled || isSubmitting}
        ref={ref}
        {...props}
      >
        {placeholder && (
          <option value="" disabled>
            {placeholder}
          </option>
        )}
        {options.map((option) => (
          <option 
            key={option.value} 
            value={option.value}
            disabled={option.disabled}
            className="bg-carbon-black text-white"
          >
            {option.label}
          </option>
        ))}
      </select>
    );
  }
);

Select.displayName = "Select";

// Checkbox Component
interface CheckboxProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  description?: string;
}

export const Checkbox = forwardRef<HTMLInputElement, CheckboxProps>(
  ({ className, label, description, disabled, ...props }, ref) => {
    const { isSubmitting } = useContext(FormContext);
    const checkboxId = useId();
    
    return (
      <div className="flex items-start space-x-3">
        <input
          type="checkbox"
          id={checkboxId}
          className={cn(
            "h-4 w-4 rounded border-white/20 bg-white/5 text-neon-green focus:ring-2 focus:ring-neon-green focus:ring-offset-2 focus:ring-offset-carbon-black disabled:cursor-not-allowed disabled:opacity-50 transition-colors",
            className
          )}
          disabled={disabled || isSubmitting}
          ref={ref}
          {...props}
        />
        {(label || description) && (
          <div className="space-y-1">
            {label && (
              <label 
                htmlFor={checkboxId}
                className="text-sm font-medium text-white cursor-pointer"
              >
                {label}
              </label>
            )}
            {description && (
              <p className="text-sm text-gray-400">{description}</p>
            )}
          </div>
        )}
      </div>
    );
  }
);

Checkbox.displayName = "Checkbox";

// Radio Group Component
interface RadioOption {
  value: string;
  label: string;
  description?: string;
  disabled?: boolean;
}

interface RadioGroupProps {
  name: string;
  options: RadioOption[];
  value?: string;
  onChange?: (value: string) => void;
  className?: string;
  disabled?: boolean;
}

export const RadioGroup = forwardRef<HTMLDivElement, RadioGroupProps>(
  ({ name, options, value, onChange, className, disabled }, ref) => {
    const { isSubmitting } = useContext(FormContext);
    
    return (
      <div ref={ref} className={cn("space-y-3", className)}>
        {options.map((option) => {
          const radioId = useId();
          return (
            <div key={option.value} className="flex items-start space-x-3">
              <input
                type="radio"
                id={radioId}
                name={name}
                value={option.value}
                checked={value === option.value}
                onChange={(e) => onChange?.(e.target.value)}
                disabled={disabled || isSubmitting || option.disabled}
                className="h-4 w-4 border-white/20 bg-white/5 text-neon-green focus:ring-2 focus:ring-neon-green focus:ring-offset-2 focus:ring-offset-carbon-black disabled:cursor-not-allowed disabled:opacity-50 transition-colors"
              />
              <div className="space-y-1">
                <label 
                  htmlFor={radioId}
                  className="text-sm font-medium text-white cursor-pointer"
                >
                  {option.label}
                </label>
                {option.description && (
                  <p className="text-sm text-gray-400">{option.description}</p>
                )}
              </div>
            </div>
          );
        })}
      </div>
    );
  }
);

RadioGroup.displayName = "RadioGroup";

// Form Validation Hook
export function useFormValidation<T extends Record<string, any>>(
  initialValues: T,
  validationRules: Record<keyof T, (value: any) => string | undefined>
) {
  const [values, setValues] = useState<T>(initialValues);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const validateField = (name: keyof T, value: any) => {
    const rule = validationRules[name];
    return rule ? rule(value) : undefined;
  };

  const validateAll = () => {
    const newErrors: Record<string, string> = {};
    let isValid = true;

    Object.keys(validationRules).forEach((key) => {
      const error = validateField(key as keyof T, values[key]);
      if (error) {
        newErrors[key] = error;
        isValid = false;
      }
    });

    setErrors(newErrors);
    return isValid;
  };

  const setValue = (name: keyof T, value: any) => {
    setValues(prev => ({ ...prev, [name]: value }));
    
    // Validate field if it's been touched
    if (touched[name as string]) {
      const error = validateField(name, value);
      setErrors(prev => ({
        ...prev,
        [name]: error || ''
      }));
    }
  };

  const setFieldTouched = (name: keyof T) => {
    setTouched(prev => ({ ...prev, [name]: true }));
    
    // Validate field when touched
    const error = validateField(name, values[name]);
    if (error) {
      setErrors(prev => ({ ...prev, [name]: error }));
    }
  };

  const handleSubmit = async (onSubmit: (values: T) => Promise<void> | void) => {
    setIsSubmitting(true);
    
    // Mark all fields as touched
    const allTouched = Object.keys(values).reduce((acc, key) => {
      acc[key] = true;
      return acc;
    }, {} as Record<string, boolean>);
    setTouched(allTouched);

    if (validateAll()) {
      try {
        await onSubmit(values);
      } catch (error) {
        console.error('Form submission error:', error);
      }
    }
    
    setIsSubmitting(false);
  };

  const reset = () => {
    setValues(initialValues);
    setErrors({});
    setTouched({});
    setIsSubmitting(false);
  };

  return {
    values,
    errors,
    touched,
    isSubmitting,
    setValue,
    setFieldTouched,
    handleSubmit,
    reset,
    validateAll
  };
}

// Common validation rules
export const validationRules = {
  required: (value: any) => {
    if (!value || (typeof value === 'string' && !value.trim())) {
      return 'This field is required';
    }
  },
  
  email: (value: string) => {
    if (value && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
      return 'Please enter a valid email address';
    }
  },
  
  minLength: (min: number) => (value: string) => {
    if (value && value.length < min) {
      return `Must be at least ${min} characters`;
    }
  },
  
  maxLength: (max: number) => (value: string) => {
    if (value && value.length > max) {
      return `Must be no more than ${max} characters`;
    }
  },
  
  pattern: (regex: RegExp, message: string) => (value: string) => {
    if (value && !regex.test(value)) {
      return message;
    }
  },
  
  passwordStrength: (value: string) => {
    if (!value) return;
    
    const hasLower = /[a-z]/.test(value);
    const hasUpper = /[A-Z]/.test(value);
    const hasNumber = /\d/.test(value);
    const hasSpecial = /[!@#$%^&*(),.?":{}|<>]/.test(value);
    const isLongEnough = value.length >= 8;
    
    if (!isLongEnough) return 'Password must be at least 8 characters';
    if (!hasLower) return 'Password must contain a lowercase letter';
    if (!hasUpper) return 'Password must contain an uppercase letter';
    if (!hasNumber) return 'Password must contain a number';
    if (!hasSpecial) return 'Password must contain a special character';
  },
  
  confirmPassword: (originalPassword: string) => (value: string) => {
    if (value && value !== originalPassword) {
      return 'Passwords do not match';
    }
  }
};