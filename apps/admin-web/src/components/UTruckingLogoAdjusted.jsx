import React from 'react';

const UTruckingLogoAdjusted = ({ className }) => {
  return (
    <div className={`flex items-center ${className}`}>
      {/* Logo container with blue background */}
      <div className="bg-[#0a44a3] rounded-md flex items-center overflow-hidden">
        {/* Logo image on the left with white background */}
        <div className="bg-white p-3 rounded-l-md flex items-center justify-center" style={{ minWidth: '60px', minHeight: '50px' }}>
          {/* Using SVG directly for better control */}
          <svg
            width="50"
            height="40"
            viewBox="0 0 200 200"
            xmlns="http://www.w3.org/2000/svg"
          >
            <g fill="#0047AB">
              {/* U letter */}
              <path d="M30,30 L50,30 L50,100 C50,110 45,120 35,120 L30,120 L30,30 Z" />
              <path d="M170,30 L150,30 L150,100 C150,110 155,120 165,120 L170,120 L170,30 Z" />
              <path d="M35,120 L165,120 L165,140 L35,140 L35,120 Z" />
              
              {/* Oval with text */}
              <ellipse cx="100" cy="85" rx="70" ry="25" stroke="#0047AB" strokeWidth="3" fill="white" />
              <text x="100" y="90" fontFamily="Arial, sans-serif" fontSize="16" fontWeight="bold" textAnchor="middle" fill="#0047AB">utrucking</text>
            </g>
          </svg>
        </div>

        {/* Company name on the right */}
        <div className="px-4 py-2">
          <span className="text-white font-bold text-xl">UTrucking</span>
        </div>
      </div>
    </div>
  );
};

export default UTruckingLogoAdjusted;
