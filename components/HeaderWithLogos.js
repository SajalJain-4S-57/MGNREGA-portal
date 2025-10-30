// components/HeaderWithLogos.js
// Government-style header with National Emblem and MGNREGA logo

import React from 'react'

/**
 * Header Component with Official Logos
 * Displays the application header with government styling and official emblems
 */
export default function HeaderWithLogos() {
  return (
    <header className="bg-gradient-to-r from-gov-orange-500 via-white to-gov-green-500 shadow-lg">
      <div className="bg-gov-blue-700 bg-opacity-95">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between flex-wrap gap-4">
            {/* Left Section - National Emblem + Title */}
            <div className="flex items-center space-x-4 flex-1">
              {/* National Emblem of India */}
              <div className="flex-shrink-0">
                <img 
                  src="https://upload.wikimedia.org/wikipedia/commons/thumb/5/55/Emblem_of_India.svg/120px-Emblem_of_India.svg.png" 
                  alt="National Emblem of India"
                  className="h-20 w-20 object-contain bg-white rounded-full p-2 shadow-lg"
                />
              </div>
              
              {/* Title Section */}
              <div className="flex-1">
                <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white leading-tight">
                  Our Voice, Our Rights
                </h1>
                <p className="text-lg sm:text-xl text-gov-orange-500 font-semibold mt-1">
                  हमारी आवाज़, हमारे अधिकार
                </p>
                <p className="text-sm text-gray-200 mt-1">
                  MGNREGA Performance Dashboard - All India
                </p>
              </div>
            </div>
            
            {/* Right Section - MGNREGA Logo + Government Badge */}
            <div className="flex items-center justify-center bg-white rounded-xl shadow-lg p-4 space-x-6">
              {/* MGNREGA Logo */}
              <img 
                src="/images/MGNREGA.png" 
                alt="MGNREGA Logo"
                className="h-20 object-contain rounded-lg p-2 bg-white"
              />

              {/* Government of India Badge */}
              <div className="text-center">
                <p className="text-sm font-bold text-gov-blue-700">Ministry of Rural Development</p>
                <p className="text-sm font-bold text-gov-blue-700">ग्रामीण विकास मंत्रालय</p>
                <p className="text-xs text-gray-600 font-medium">Government of India</p>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Tricolor bar */}
      <div className="h-1 bg-gradient-to-r from-gov-orange-500 via-white to-gov-green-500"></div>
    </header>
  )
}