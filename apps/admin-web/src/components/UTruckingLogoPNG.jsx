import React from 'react';

const UTruckingLogoPNG = ({ className }) => {
  return (
    <div className={`flex items-center ${className}`}>
      {/* Logo container with blue background */}
      <div className="bg-[#0a44a3] rounded-md flex items-center overflow-hidden">
        {/* Logo image on the left with white background */}
        <div className="bg-white p-3 rounded-l-md">
          {/* Using direct URL to the image in public directory */}
          <img
            src="/utrucking-logo.svg"
            alt="UTrucking Logo"
            className="h-10 w-auto object-contain"
            style={{ transform: 'scale(0.8)' }}
            onError={(e) => {
              console.error('Error loading logo');
              e.target.src = '/utrucking-logo.svg';
            }}
          />
        </div>

        {/* Company name on the right */}
        <div className="px-4 py-2">
          <span className="text-white font-bold text-xl">UTrucking</span>
        </div>
      </div>
    </div>
  );
};

export default UTruckingLogoPNG;
