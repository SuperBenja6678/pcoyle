
import React from 'react';

const Logo: React.FC<{ className?: string }> = ({ className }) => {
  return (
    <svg 
      className={className} 
      viewBox="0 0 600 200" 
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <style>
          {`
            .text-base {
              font-family: 'Arial Black', 'Impact', 'Arial', sans-serif;
              font-weight: 900;
              font-size: 150px;
            }
            .grey { fill: #6e7072; }
            .dark { fill: #1c252b; }
            .red  { fill: #f53333; }
          `}
        </style>
      </defs>
      <g transform="translate(20, 150)">
        <text x="0" y="0" className="text-base grey">P</text>
        <text x="95" y="0" className="text-base dark">C</text>
        <text x="205" y="0" className="text-base dark">o</text>
        <text x="295" y="0" className="text-base dark">y</text>
        <text x="375" y="0" className="text-base red" transform="rotate(-18, 415, 0)">L</text>
        <text x="455" y="0" className="text-base dark">e</text>
      </g>
    </svg>
  );
};

export default Logo;
