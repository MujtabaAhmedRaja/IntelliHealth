import React from 'react';

const Button = ({ children, variant = 'primary', className = '', as: Component = 'button', ...props }) => {
  const baseStyles = 'px-d-lg py-d-sm rounded-d-lg font-headline-sm text-body-md transition-all duration-300 inline-flex items-center justify-center cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed';
  
  const variants = {
    primary: 'bg-primary-container text-on-primary-container hover:bg-primary',
    secondary: 'border border-primary text-primary hover:bg-primary/10',
    large: 'px-d-xl py-d-md text-headline-sm glow-hover',
    ghost: 'text-on-surface-variant hover:text-primary transition-colors duration-200',
  };

  return (
    <Component 
      className={`${baseStyles} ${variants[variant] || variants.primary} ${className}`}
      {...props}
    >
      {children}
    </Component>
  );
};

export default Button;
