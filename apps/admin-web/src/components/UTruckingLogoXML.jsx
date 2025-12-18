import React from 'react';

const UTruckingLogoXML = ({ className }) => {
  return (
    <div className={`${className}`}>
      {/* Standalone logo based on the image */}
      <svg
        viewBox="0 0 200 200"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full"
      >
        {/* Main U shape with white outline */}
        <path
          d="M40,30 L40,80 L55,80 L55,110 C55,120 50,130 40,130 L30,130 L30,30 L40,30 Z"
          fill="#0a44a3"
          stroke="white"
          strokeWidth="3"
        />
        <path
          d="M160,30 L160,80 L145,80 L145,110 C145,120 150,130 160,130 L170,130 L170,30 L160,30 Z"
          fill="#0a44a3"
          stroke="white"
          strokeWidth="3"
        />
        <path
          d="M40,130 L160,130 L160,160 L40,160 Z"
          fill="#0a44a3"
          stroke="white"
          strokeWidth="3"
        />

        {/* Middle connecting section */}
        <path
          d="M85,30 L85,80 L100,80 L100,30 L115,30 L115,80 L130,80 L130,110 C130,120 125,130 115,130 L85,130 L70,130 L70,110 C70,120 75,130 85,130 L85,130 Z"
          fill="#0a44a3"
          stroke="white"
          strokeWidth="3"
        />

        {/* Oval with text */}
        <ellipse
          cx="100"
          cy="95"
          rx="60"
          ry="20"
          fill="white"
          stroke="#0a44a3"
          strokeWidth="3"
        />

        {/* Text in oval */}
        <text
          x="100"
          y="100"
          fontFamily="Arial, sans-serif"
          fontSize="16"
          fontWeight="bold"
          textAnchor="middle"
          fill="#0a44a3"
        >
          utrucking
        </text>
      </svg>
    </div>
  );
};

export default UTruckingLogoXML;
