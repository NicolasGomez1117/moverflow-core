import React from 'react';

const UTruckingLogoImage = ({ className }) => {
  return (
    <div className={`flex items-center ${className}`}>
      {/* Logo container with blue background */}
      <div className="bg-[#0a44a3] rounded-md flex items-center overflow-hidden">
        {/* Logo image on the left with white background */}
        <div className="bg-white p-2 rounded-l-md">
          <img src="/utrucking-logo.svg" alt="UTrucking Logo" className="h-10 w-auto" />
        </div>

        {/* Company name on the right */}
        <div className="px-4 py-2">
          <span className="text-white font-bold text-xl">UTrucking</span>
        </div>
      </div>
    </div>
  );
};

export default UTruckingLogoImage;
