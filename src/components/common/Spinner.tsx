import React from 'react';

interface FullPageSpinnerProps {
  spinnerColor?: string;
  backdropColor?: string;
  size?: 'sm' | 'md' | 'lg';
}

export const FullPageSpinner: React.FC<FullPageSpinnerProps> = ({
  spinnerColor = 'border-blue-500',
  size = 'md'
}) => {
  const sizeClasses = {
    sm: 'h-8 w-8 border-2',
    md: 'h-12 w-12 border-[3px]',
    lg: 'h-16 w-16 border-4'
  };

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center bg-opacity-40 bg-black/70"
      aria-busy="true"
    >
      <div
        className={`animate-spin rounded-full ${sizeClasses[size]} ${spinnerColor} border-t-transparent`}
      />
    </div>
  );
};