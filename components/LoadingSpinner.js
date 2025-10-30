// components/LoadingSpinner.js
// Loading spinner component for async operations

import React from 'react'

/**
 * LoadingSpinner Component
 * Displays a centered loading spinner with message
 * 
 * @param {string} message - Optional loading message to display
 */
export default function LoadingSpinner({ message = 'Loading data...' }) {
  return (
    <div className="flex flex-col items-center justify-center py-12">
      {/* Spinning circle */}
      <div className="relative">
        <div className="w-16 h-16 border-4 border-gov-blue-200 border-t-gov-blue-600 rounded-full animate-spin"></div>
        <div className="absolute inset-0 w-16 h-16 border-4 border-transparent border-r-gov-orange-500 rounded-full animate-spin" style={{ animationDirection: 'reverse', animationDuration: '1.5s' }}></div>
      </div>
      
      {/* Loading message */}
      <p className="mt-4 text-lg text-gray-600 font-medium animate-pulse">
        {message}
      </p>
      <p className="mt-2 text-sm text-gray-500">
        कृपया प्रतीक्षा करें... Please wait...
      </p>
    </div>
  )
}