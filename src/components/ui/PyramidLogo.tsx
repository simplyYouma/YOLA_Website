import React from 'react';

export default function PyramidLogo({ 
  size = 28, 
  className = "", 
  style 
}: { 
  size?: number, 
  className?: string, 
  style?: React.CSSProperties 
}) {
  return (
    <div 
      className={className}
      style={{
        width: size,
        height: size,
        backgroundColor: '#000000',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        borderRadius: '25%', // Slightly rounded for premium look
        flexShrink: 0,
        ...style
      }}
    >
      <svg 
        width={size * 0.5} 
        height={(size * 0.5) * (65/76)} 
        viewBox="0 0 76 65" 
        fill="none" 
        xmlns="http://www.w3.org/2000/svg"
      >
        <path 
          d="M37.5274 0L75.0548 65H0L37.5274 0Z" 
          fill="white" 
        />
      </svg>
    </div>
  );
}



