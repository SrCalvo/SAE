import React from 'react';
import './Button.css'; // We'll create this to hold button specific CSS if needed, or rely on global

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'outline' | 'sos' | 'back';
  fullWidth?: boolean;
}

export const Button: React.FC<ButtonProps> = ({
  children,
  variant = 'primary',
  fullWidth = false,
  className = '',
  ...props
}) => {
  let baseClass = 'btn';

  if (variant === 'outline') baseClass += ' btn-outline';
  if (variant === 'sos') baseClass += ' btn-sos-primary';
  if (variant === 'back') baseClass = 'btn-back';

  if (fullWidth) baseClass += ' w-full';

  return (
    <button className={`${baseClass} ${className}`} {...props}>
      {children}
    </button>
  );
};
