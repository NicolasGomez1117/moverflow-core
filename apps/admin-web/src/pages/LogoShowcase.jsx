import React from 'react';
import UTruckingLogo from '../components/UTruckingLogo';
import UTruckingLogoStandalone from '../components/UTruckingLogoStandalone';
import UTruckingIcon from '../components/UTruckingIcon';
import UTruckingLogoImage from '../components/UTruckingLogoImage';
import UTruckingLogoImageStandalone from '../components/UTruckingLogoImageStandalone';
import UTruckingLogoPNG from '../components/UTruckingLogoPNG';
import UTruckingLogoAdjusted from '../components/UTruckingLogoAdjusted';
import UTruckingLogoXML from '../components/UTruckingLogoXML';
import UTruckingLogoSVG from '../components/UTruckingLogoSVG';
import UTruckingLogoInverted from '../components/UTruckingLogoInverted';

const LogoShowcase = () => {
  return (
    <div className="max-w-4xl mx-auto">
      <h1 className="text-2xl font-semibold text-gray-900 mb-8">UTrucking Logo Showcase</h1>

      <div className="space-y-12">
        <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4 mb-8">
          <div className="flex">
            <div className="flex-shrink-0">
              <svg className="h-5 w-5 text-yellow-400" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
              </svg>
            </div>
            <div className="ml-3">
              <p className="text-sm text-yellow-700">
                <strong>Implementation Note:</strong> For the best results, use the original logo image file directly instead of the SVG recreations shown below. See the "Image-Based Logo" sections for implementation instructions.
              </p>
            </div>
          </div>
        </div>

        <section>
          <h2 className="text-xl font-medium text-gray-800 mb-4">Inverted SVG Logo (Latest Implementation)</h2>
          <div className="p-8 bg-gray-100 rounded-lg flex flex-col items-center space-y-8">
            <div>
              <h3 className="text-lg font-medium text-gray-700 mb-2">Standard Display (White on Blue Header)</h3>
              <div className="w-64 h-64 bg-blue-800 p-4 rounded-lg">
                <UTruckingLogoInverted />
              </div>
            </div>
            <div>
              <h3 className="text-lg font-medium text-gray-700 mb-2">In Navigation Header</h3>
              <div className="bg-blue-800 p-4 rounded-lg flex items-center">
                <div className="w-20 h-20 mr-3">
                  <UTruckingLogoInverted />
                </div>
                <span className="text-white font-bold text-2xl">UTrucking</span>
              </div>
            </div>
          </div>
        </section>

        <section>
          <h2 className="text-xl font-medium text-gray-800 mb-4">Original SVG Logo</h2>
          <div className="p-8 bg-gray-100 rounded-lg flex flex-col items-center space-y-8">
            <div>
              <h3 className="text-lg font-medium text-gray-700 mb-2">Standard Display (Blue on White)</h3>
              <div className="w-64 h-64">
                <UTruckingLogoSVG />
              </div>
            </div>
            <div>
              <h3 className="text-lg font-medium text-gray-700 mb-2">On Blue Background (with white container)</h3>
              <div className="bg-blue-800 p-4 rounded-lg flex items-center">
                <div className="w-16 h-16 bg-white rounded-md p-1 mr-3">
                  <UTruckingLogoSVG />
                </div>
                <span className="text-white font-bold text-2xl">UTrucking</span>
              </div>
            </div>
          </div>
          <div className="mt-4 bg-gray-50 p-4 rounded border border-gray-200">
            <p className="text-sm text-gray-700 font-mono">
              {'// Inverted logo (white on blue header)'}<br />
              {'<div className="w-64 h-64 bg-blue-800 p-4 rounded-lg">'}<br />
              {'  <UTruckingLogoInverted />'}<br />
              {'</div>'}
            </p>
            <p className="mt-4 text-sm text-gray-700 font-mono">
              {'// In navigation header'}<br />
              {'<div className="bg-blue-800 p-4 rounded-lg flex items-center">'}<br />
              {'  <div className="w-20 h-20 mr-3">'}<br />
              {'    <UTruckingLogoInverted />'}<br />
              {'  </div>'}<br />
              {'  <span className="text-white font-bold text-2xl">UTrucking</span>'}<br />
              {'</div>'}
            </p>
            <p className="mt-4 text-sm text-gray-700 font-mono">
              {'// Original logo (blue on white)'}<br />
              {'<div className="w-64 h-64"><UTruckingLogoSVG /></div>'}
            </p>
          </div>
          <div className="mt-4 bg-blue-50 p-4 rounded border border-blue-200">
            <h3 className="text-sm font-medium text-blue-800 mb-2">Implementation Notes:</h3>
            <ol className="list-decimal pl-5 text-sm text-blue-700 space-y-1">
              <li>Uses the exact SVG file provided with inverted colors (white instead of blue)</li>
              <li>Provides the most accurate representation of the logo with better contrast</li>
              <li>Currently used in the main navigation directly against the blue header</li>
              <li>Inverted colors ensure visibility against the blue header without requiring any container</li>
              <li>Maintains consistent appearance across all screen sizes</li>
              <li>Preserves all details from the original design while improving visibility</li>
              <li>Clean implementation with no additional background elements</li>
            </ol>
          </div>
        </section>

        <section>
          <h2 className="text-xl font-medium text-gray-800 mb-4">XML-Based Logo (Previous Implementation)</h2>
          <div className="p-8 bg-gray-100 rounded-lg flex justify-center">
            <div className="w-64 h-64">
              <UTruckingLogoXML />
            </div>
          </div>
          <div className="mt-4 bg-gray-50 p-4 rounded border border-gray-200">
            <p className="text-sm text-gray-700 font-mono">
              {'<div className="w-64 h-64"><UTruckingLogoXML /></div>'}
            </p>
          </div>
          <div className="mt-4 bg-blue-50 p-4 rounded border border-blue-200">
            <h3 className="text-sm font-medium text-blue-800 mb-2">Implementation Notes:</h3>
            <ol className="list-decimal pl-5 text-sm text-blue-700 space-y-1">
              <li>Created from Android Vector Drawable XML format</li>
              <li>Attempted to recreate the logo design</li>
              <li>Previously used in the main navigation</li>
              <li>Replaced with more accurate SVG implementation</li>
            </ol>
          </div>
        </section>

        <section>
          <h2 className="text-xl font-medium text-gray-800 mb-4">Adjusted Logo (Previous Implementation)</h2>
          <div className="p-8 bg-gray-100 rounded-lg flex justify-center">
            <UTruckingLogoAdjusted className="w-64" />
          </div>
          <div className="mt-4 bg-gray-50 p-4 rounded border border-gray-200">
            <p className="text-sm text-gray-700 font-mono">
              {'<UTruckingLogoAdjusted className="w-64" />'}
            </p>
          </div>
          <div className="mt-4 bg-blue-50 p-4 rounded border border-blue-200">
            <h3 className="text-sm font-medium text-blue-800 mb-2">Implementation Notes:</h3>
            <ol className="list-decimal pl-5 text-sm text-blue-700 space-y-1">
              <li>Uses SVG with adjusted viewBox for proper scaling</li>
              <li>Provides consistent appearance across devices</li>
              <li>Previously used in the main navigation</li>
            </ol>
          </div>
        </section>

        <section>
          <h2 className="text-xl font-medium text-gray-800 mb-4">PNG Logo (Alternative)</h2>
          <div className="p-8 bg-gray-100 rounded-lg flex justify-center">
            <UTruckingLogoPNG className="w-64" />
          </div>
          <div className="mt-4 bg-gray-50 p-4 rounded border border-gray-200">
            <p className="text-sm text-gray-700 font-mono">
              {'<UTruckingLogoPNG className="w-64" />'}
            </p>
          </div>
          <div className="mt-4 bg-blue-50 p-4 rounded border border-blue-200">
            <h3 className="text-sm font-medium text-blue-800 mb-2">Implementation Notes:</h3>
            <ol className="list-decimal pl-5 text-sm text-blue-700 space-y-1">
              <li>Uses PNG image from the public directory</li>
              <li>Preserves exact appearance of the logo</li>
              <li>Alternative implementation</li>
            </ol>
          </div>
        </section>

        <section>
          <h2 className="text-xl font-medium text-gray-800 mb-4">Image-Based Horizontal Logo (Alternative)</h2>
          <div className="p-8 bg-gray-100 rounded-lg flex justify-center">
            <UTruckingLogoImage className="w-64" />
          </div>
          <div className="mt-4 bg-gray-50 p-4 rounded border border-gray-200">
            <p className="text-sm text-gray-700 font-mono">
              {'<UTruckingLogoImage className="w-64" />'}
            </p>
          </div>
          <div className="mt-4 bg-blue-50 p-4 rounded border border-blue-200">
            <h3 className="text-sm font-medium text-blue-800 mb-2">Implementation Instructions:</h3>
            <ol className="list-decimal pl-5 text-sm text-blue-700 space-y-1">
              <li>Save the UTrucking logo image to your project's assets folder</li>
              <li>Import the image in your component</li>
              <li>Use the image directly in your component</li>
            </ol>
          </div>
        </section>

        <section>
          <h2 className="text-xl font-medium text-gray-800 mb-4">Image-Based Standalone Logo (Recommended)</h2>
          <div className="p-8 bg-gray-100 rounded-lg flex justify-center">
            <UTruckingLogoImageStandalone className="w-64 h-64" />
          </div>
          <div className="mt-4 bg-gray-50 p-4 rounded border border-gray-200">
            <p className="text-sm text-gray-700 font-mono">
              {'<UTruckingLogoImageStandalone className="w-64 h-64" />'}
            </p>
          </div>
        </section>

        <section>
          <h2 className="text-xl font-medium text-gray-800 mb-4">SVG Horizontal Logo (Alternative)</h2>
          <div className="p-8 bg-gray-100 rounded-lg flex justify-center">
            <UTruckingLogo className="w-64" />
          </div>
          <div className="mt-4 bg-gray-50 p-4 rounded border border-gray-200">
            <p className="text-sm text-gray-700 font-mono">
              {'<UTruckingLogo className="w-64" />'}
            </p>
          </div>
        </section>

        <section>
          <h2 className="text-xl font-medium text-gray-800 mb-4">SVG Standalone Logo (Alternative)</h2>
          <div className="p-8 bg-gray-100 rounded-lg flex justify-center">
            <UTruckingLogoStandalone className="w-full max-w-md" />
          </div>
          <div className="mt-4 bg-gray-50 p-4 rounded border border-gray-200">
            <p className="text-sm text-gray-700 font-mono">
              {'<UTruckingLogoStandalone className="w-full max-w-md" />'}
            </p>
          </div>
        </section>

        <section>
          <h2 className="text-xl font-medium text-gray-800 mb-4">SVG Icon Only (Alternative)</h2>
          <div className="p-8 bg-gray-100 rounded-lg flex justify-center">
            <UTruckingIcon className="w-32 h-32" />
          </div>
          <div className="mt-4 bg-gray-50 p-4 rounded border border-gray-200">
            <p className="text-sm text-gray-700 font-mono">
              {'<UTruckingIcon className="w-32 h-32" />'}
            </p>
          </div>
        </section>

        <section>
          <h2 className="text-xl font-medium text-gray-800 mb-4">Logo Specifications</h2>
          <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
            <ul className="list-disc pl-5 space-y-2">
              <li><strong>Primary Color:</strong> <span className="font-mono">#0a44a3</span> (Blue)</li>
              <li><strong>Inverted Primary Color:</strong> <span className="font-mono">#FFFFFF</span> (White)</li>
              <li><strong>Logo Design:</strong> "U" shape with oval band containing "utrucking" text</li>
              <li><strong>Current Implementation:</strong> Inverted SVG file (white on blue)</li>
              <li><strong>Display in Header:</strong> Larger white logo directly on blue header, company name on right</li>
              <li><strong>No Background Container:</strong> Clean implementation without additional containers</li>
              <li><strong>Size:</strong> Increased from 40px to 56px (w-14 h-14) for better visibility</li>
              <li><strong>Padding:</strong> Consistent padding between logo and text</li>
              <li><strong>Contrast:</strong> High contrast between white logo and blue header background</li>
              <li><strong>Vector Format:</strong> Scalable to any size without quality loss</li>
              <li><strong>Source File:</strong> <span className="font-mono">2hF3XY01.svg</span> (modified with inverted colors)</li>
            </ul>
          </div>
        </section>
      </div>
    </div>
  );
};

export default LogoShowcase;
