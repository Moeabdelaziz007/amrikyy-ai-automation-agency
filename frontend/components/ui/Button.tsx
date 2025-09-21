'use client';

import { forwardRef, ReactNode } from 'react';
import { motion, HTMLMotionProps } from 'framer-motion';
import { Loader2 } from 'lucide-react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/lib/utils';

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-lg text-sm font-medium transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 relative overflow-hidden group",
  {
    variants: {
      variant: {
        // Primary variants
        primary: "bg-gradient-to-r from-neon-green to-cyber-blue text-carbon-black hover:shadow-lg hover:shadow-neon-green/25 focus-visible:ring-neon-green",
        secondary: "bg-gradient-to-r from-cyber-blue to-electric-purple text-white hover:shadow-lg hover:shadow-cyber-blue/25 focus-visible:ring-cyber-blue",
        
        // Outline variants
        outline: "border-2 border-neon-green text-neon-green bg-transparent hover:bg-neon-green hover:text-carbon-black focus-visible:ring-neon-green",
        "outline-secondary": "border-2 border-cyber-blue text-cyber-blue bg-transparent hover:bg-cyber-blue hover:text-white focus-visible:ring-cyber-blue",
        
        // Ghost variants
        ghost: "text-white bg-white/5 hover:bg-white/10 focus-visible:ring-white/20",
        "ghost-neon": "text-neon-green bg-neon-green/5 hover:bg-neon-green/10 focus-visible:ring-neon-green",
        
        // Destructive
        destructive: "bg-gradient-to-r from-red-500 to-red-600 text-white hover:shadow-lg hover:shadow-red-500/25 focus-visible:ring-red-500",
        
        // Special variants
        neon: "bg-transparent border-2 border-neon-green text-neon-green hover:bg-neon-green hover:text-carbon-black hover:shadow-[0_0_20px_rgba(0,255,65,0.5)] focus-visible:ring-neon-green",
        cyber: "bg-transparent border-2 border-cyber-blue text-cyber-blue hover:bg-cyber-blue hover:text-white hover:shadow-[0_0_20px_rgba(0,102,255,0.5)] focus-visible:ring-cyber-blue",
        
        // Glass effect
        glass: "bg-white/10 backdrop-blur-md border border-white/20 text-white hover:bg-white/20 focus-visible:ring-white/30",
        
        // Gradient glow
        "gradient-glow": "bg-gradient-to-r from-neon-green via-cyber-blue to-electric-purple text-white hover:shadow-[0_0_30px_rgba(0,255,65,0.3)] focus-visible:ring-neon-green",
      },
      size: {
        sm: "h-8 px-3 text-xs",
        default: "h-10 px-4 py-2",
        lg: "h-12 px-6 text-base",
        xl: "h-14 px-8 text-lg",
        icon: "h-10 w-10",
        "icon-sm": "h-8 w-8",
        "icon-lg": "h-12 w-12",
      },
      animation: {
        none: "",
        pulse: "animate-pulse",
        bounce: "hover:animate-bounce",
        shake: "hover:animate-shake",
        glow: "animate-glow",
      }
    },
    defaultVariants: {
      variant: "primary",
      size: "default",
      animation: "none",
    },
  }
);

export interface ButtonProps
  extends Omit<HTMLMotionProps<"button">, "size">,
    VariantProps<typeof buttonVariants> {
  loading?: boolean;
  loadingText?: string;
  leftIcon?: ReactNode;
  rightIcon?: ReactNode;
  ripple?: boolean;
  shimmer?: boolean;
  children?: ReactNode;
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ 
    className, 
    variant, 
    size, 
    animation,
    loading = false,
    loadingText,
    leftIcon,
    rightIcon,
    ripple = true,
    shimmer = false,
    disabled,
    children,
    onClick,
    ...props 
  }, ref) => {
    const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
      if (loading || disabled) return;
      
      // Ripple effect
      if (ripple) {
        const button = e.currentTarget;
        const rect = button.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        const x = e.clientX - rect.left - size / 2;
        const y = e.clientY - rect.top - size / 2;
        
        const ripple = document.createElement('span');
        ripple.style.cssText = `
          position: absolute;
          width: ${size}px;
          height: ${size}px;
          left: ${x}px;
          top: ${y}px;
          background: rgba(255, 255, 255, 0.3);
          border-radius: 50%;
          transform: scale(0);
          animation: ripple 0.6s linear;
          pointer-events: none;
        `;
        
        button.appendChild(ripple);
        setTimeout(() => ripple.remove(), 600);
      }
      
      onClick?.(e);
    };

    return (
      <>
        <style jsx>{`
          @keyframes ripple {
            to {
              transform: scale(4);
              opacity: 0;
            }
          }
          
          @keyframes shake {
            0%, 100% { transform: translateX(0); }
            25% { transform: translateX(-2px); }
            75% { transform: translateX(2px); }
          }
          
          @keyframes glow {
            0%, 100% { box-shadow: 0 0 5px currentColor; }
            50% { box-shadow: 0 0 20px currentColor; }
          }
          
          .animate-shake:hover {
            animation: shake 0.5s ease-in-out;
          }
          
          .animate-glow {
            animation: glow 2s ease-in-out infinite;
          }
        `}</style>
        
        <motion.button
          ref={ref}
          className={cn(buttonVariants({ variant, size, animation, className }))}
          disabled={loading || disabled}
          onClick={handleClick}
          whileHover={{ scale: loading || disabled ? 1 : 1.02 }}
          whileTap={{ scale: loading || disabled ? 1 : 0.98 }}
          transition={{ type: "spring", stiffness: 400, damping: 17 }}
          {...props}
        >
          {/* Shimmer effect */}
          {shimmer && (
            <div className="absolute inset-0 -top-px overflow-hidden rounded-lg">
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -skew-x-12 animate-shimmer" />
            </div>
          )}
          
          {/* Loading state */}
          {loading && (
            <Loader2 className="w-4 h-4 animate-spin" />
          )}
          
          {/* Left icon */}
          {!loading && leftIcon && (
            <span className="flex-shrink-0">{leftIcon}</span>
          )}
          
          {/* Button text */}
          <span className="relative z-10">
            {loading ? (loadingText || 'Loading...') : children}
          </span>
          
          {/* Right icon */}
          {!loading && rightIcon && (
            <span className="flex-shrink-0">{rightIcon}</span>
          )}
        </motion.button>
      </>
    );
  }
);

Button.displayName = "Button";

export { Button, buttonVariants };

// Specialized button components
export const PrimaryButton = forwardRef<HTMLButtonElement, Omit<ButtonProps, 'variant'>>(
  (props, ref) => <Button ref={ref} variant="primary" {...props} />
);

export const SecondaryButton = forwardRef<HTMLButtonElement, Omit<ButtonProps, 'variant'>>(
  (props, ref) => <Button ref={ref} variant="secondary" {...props} />
);

export const OutlineButton = forwardRef<HTMLButtonElement, Omit<ButtonProps, 'variant'>>(
  (props, ref) => <Button ref={ref} variant="outline" {...props} />
);

export const GhostButton = forwardRef<HTMLButtonElement, Omit<ButtonProps, 'variant'>>(
  (props, ref) => <Button ref={ref} variant="ghost" {...props} />
);

export const NeonButton = forwardRef<HTMLButtonElement, Omit<ButtonProps, 'variant'>>(
  (props, ref) => <Button ref={ref} variant="neon" shimmer {...props} />
);

export const CyberButton = forwardRef<HTMLButtonElement, Omit<ButtonProps, 'variant'>>(
  (props, ref) => <Button ref={ref} variant="cyber" shimmer {...props} />
);

export const GlassButton = forwardRef<HTMLButtonElement, Omit<ButtonProps, 'variant'>>(
  (props, ref) => <Button ref={ref} variant="glass" {...props} />
);

export const GradientGlowButton = forwardRef<HTMLButtonElement, Omit<ButtonProps, 'variant'>>(
  (props, ref) => <Button ref={ref} variant="gradient-glow" animation="glow" {...props} />
);

PrimaryButton.displayName = "PrimaryButton";
SecondaryButton.displayName = "SecondaryButton";
OutlineButton.displayName = "OutlineButton";
GhostButton.displayName = "GhostButton";
NeonButton.displayName = "NeonButton";
CyberButton.displayName = "CyberButton";
GlassButton.displayName = "GlassButton";
GradientGlowButton.displayName = "GradientGlowButton";