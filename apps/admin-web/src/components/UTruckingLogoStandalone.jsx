import React from 'react';

const UTruckingLogoStandalone = ({ className }) => {
  return (
    <div className={`inline-block ${className}`}>
      <svg
        width="200"
        height="60"
        viewBox="0 0 200 60"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Background */}
        <rect width="200" height="60" rx="6" fill="#0a44a3" />

        {/* White area for logo */}
        <rect x="0" y="0" width="60" height="60" rx="6" fill="white" />

        {/* U Logo - centered in white area */}
        <g transform="translate(5, 5) scale(0.5)">
          {/* Main U Shape */}
          <path d="
            M 20,10
            L 40,10
            L 40,20
            L 45,20
            L 45,10
            L 65,10
            L 65,20
            L 70,20
            L 70,10
            L 90,10
            L 90,60
            L 70,60
            L 70,70
            L 40,70
            L 40,60
            L 20,60
            L 20,10
            Z"
            fill="#0a44a3"
            stroke="white"
            strokeWidth="3"
          />

          {/* Inner U cutout */}
          <path d="
            M 30,20
            L 40,20
            L 40,50
            L 70,50
            L 70,20
            L 80,20
            L 80,60
            L 30,60
            L 30,20
            Z"
            fill="white"
          />

          {/* Oval with text */}
          <ellipse cx="55" cy="40" rx="35" ry="12" fill="#0a44a3" stroke="white" strokeWidth="2" />

          {/* Text */}
          <text x="28" y="44" fontFamily="Arial" fontSize="13" fontWeight="bold" fill="white">utrucking</text>
        </g>

        {/* Company Name */}
        <text x="75" y="36" fill="white" fontFamily="Arial" fontWeight="bold" fontSize="22">
          UTrucking
        </text>
      </svg>
    </div>
  );
};

export default UTruckingLogoStandalone;
