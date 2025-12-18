import React from 'react';

const UTruckingLogo = ({ className }) => {
  return (
    <div className={`flex items-center bg-[#0a44a3] rounded-md overflow-hidden ${className}`}>
      {/* SVG Logo */}
      <div className="p-2 bg-white rounded-l-md">
        <svg
          width="50"
          height="50"
          viewBox="0 0 100 100"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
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
        </svg>
      </div>

      {/* Company Name */}
      <div className="px-4 py-2">
        <span className="text-white font-bold text-xl">UTrucking</span>
      </div>
    </div>
  );
};

export default UTruckingLogo;
