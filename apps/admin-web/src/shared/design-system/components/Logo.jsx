import React from 'react';
import { colors } from '../styles';

/**
 * UTrucking Logo component
 * This logo should be used consistently across all UTrucking applications
 * 
 * @param {Object} props - Component props
 * @param {number} [props.width=200] - Logo width
 * @param {number} [props.height=50] - Logo height
 * @param {string} [props.className=''] - Additional CSS classes
 * @returns {React.ReactElement} Logo component
 */
export const Logo = ({
  width = 200,
  height = 50,
  className = '',
  ...props
}) => {
  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 200 50"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      {...props}
    >
      {/* Blue U shape */}
      <path
        d="M 20,5 
           L 35,5 
           L 35,10 
           L 40,10 
           L 40,5 
           L 55,5 
           L 55,10 
           L 60,10 
           L 60,5 
           L 75,5 
           L 75,30 
           L 60,30 
           L 60,35 
           L 35,35 
           L 35,30 
           L 20,30 
           L 20,5 
           Z"
        fill={colors.primary[500]}
        stroke="white"
        strokeWidth="2"
      />
      
      {/* Inner U cutout */}
      <path
        d="M 25,10 
           L 35,10 
           L 35,25 
           L 60,25 
           L 60,10 
           L 70,10 
           L 70,30 
           L 25,30 
           L 25,10 
           Z"
        fill="white"
      />
      
      {/* Text */}
      <text
        x="85"
        y="28"
        fontFamily="Arial"
        fontSize="24"
        fontWeight="bold"
        fill={colors.primary[500]}
      >
        UTrucking
      </text>
    </svg>
  );
};
