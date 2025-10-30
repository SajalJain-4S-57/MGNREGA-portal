// components/StateDistrictSelectorV2.js
// State and District selector using real JSON data

import React, { useState, useEffect } from 'react'
import { getAllStates, getDistrictsByState, mapStateNameToAPIFormat, getStats } from '../utils/stateDistrictData'

/**
 * StateDistrictSelectorV2 Component
 * Uses real India state-district JSON data
 */
export default function StateDistrictSelectorV2({ 
  selectedState,
  selectedDistrict,
  onStateChange, 
  onDistrictChange,
  onFetchData,
  isLoading 
}) {
  const [states, setStates] = useState([])
  const [districts, setDistricts] = useState([])
  const [stats, setStats] = useState({ totalStates: 0, totalDistricts: 0 })

  // Load states on mount
  useEffect(() => {
    const allStates = getAllStates()
    const dataStats = getStats()
    setStates(allStates)
    setStats(dataStats)
  }, [])

  // Load districts when state changes
  useEffect(() => {
    if (selectedState) {
      const stateDistricts = getDistrictsByState(selectedState)
      setDistricts(stateDistricts)
    } else {
      setDistricts([])
    }
  }, [selectedState])

  // Handle state selection
  const handleStateSelect = (stateName) => {
    onStateChange(stateName)
    onDistrictChange('') // Reset district
  }

  return (
    <div className="card">
      {/* Header */}
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-gov-blue-700 mb-2">
          Select State and District
        </h2>
        <p className="text-lg text-gray-600">
          राज्य और जिला चुनें
        </p>
        <p className="text-sm text-gray-500 mt-2">
          📊 {stats.totalStates} States & {stats.totalDistricts} Districts available
        </p>
      </div>
      
      {/* Selection Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
        {/* State Dropdown */}
        <div>
          <label htmlFor="state-select" className="block text-sm font-medium text-gray-700 mb-2">
            State / राज्य <span className="text-red-500">*</span>
          </label>
          <select
            id="state-select"
            value={selectedState}
            onChange={(e) => handleStateSelect(e.target.value)}
            disabled={isLoading}
            className="w-full px-4 py-3 text-lg border-2 border-gray-300 rounded-lg focus:ring-2 focus:ring-gov-blue-500 focus:border-gov-blue-500 disabled:bg-gray-100 disabled:cursor-not-allowed"
          >
            <option value="">-- Choose a State / राज्य चुनें --</option>
            {states.map((state) => (
              <option key={state.code} value={state.name}>
                {state.name}
              </option>
            ))}
          </select>
          <p className="mt-1 text-xs text-gray-500">
            {states.length} states available
          </p>
        </div>
        
        {/* District Dropdown */}
        <div>
          <label htmlFor="district-select" className="block text-sm font-medium text-gray-700 mb-2">
            District / जिला <span className="text-red-500">*</span>
          </label>
          <select
            id="district-select"
            value={selectedDistrict}
            onChange={(e) => onDistrictChange(e.target.value)}
            disabled={!selectedState || isLoading || districts.length === 0}
            className="w-full px-4 py-3 text-lg border-2 border-gray-300 rounded-lg focus:ring-2 focus:ring-gov-blue-500 focus:border-gov-blue-500 disabled:bg-gray-100 disabled:cursor-not-allowed"
          >
            <option value="">
              {!selectedState 
                ? '-- First select a state --' 
                : districts.length === 0 
                  ? '-- No districts available --'
                  : '-- Choose a District / जिला चुनें --'
              }
            </option>
            {districts.map((district) => (
              <option key={district} value={district}>
                {district}
              </option>
            ))}
          </select>
          <p className="mt-1 text-xs text-gray-500">
            {districts.length > 0 ? `${districts.length} districts in ${selectedState}` : 'Select a state first'}
          </p>
        </div>
      </div>
      
      {/* Selected Info Display */}
      {selectedState && selectedDistrict && (
        <div className="mb-6 p-4 bg-gradient-to-r from-blue-50 to-green-50 rounded-lg border-2 border-blue-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-700">
                📍 Selected Location:
              </p>
              <p className="text-lg font-bold text-gov-blue-700 mt-1">
                {selectedDistrict}, {selectedState}
              </p>
              <p className="text-xs text-gray-600 mt-1">
                API State Name: {mapStateNameToAPIFormat(selectedState)}
              </p>
            </div>
          </div>
        </div>
      )}
      
      {/* Fetch Data Button */}
      <div className="flex justify-center">
        <button
          onClick={onFetchData}
          disabled={!selectedState || !selectedDistrict || isLoading}
          className="btn-primary disabled:bg-gray-400 disabled:cursor-not-allowed px-12 py-4 text-xl"
        >
          {isLoading ? (
            <span className="flex items-center justify-center">
              <svg className="animate-spin h-6 w-6 mr-3" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              Loading Data...
            </span>
          ) : (
            <>
              📊 Fetch MGNREGA Data
              <span className="block text-sm mt-1">डेटा प्राप्त करें</span>
            </>
          )}
        </button>
      </div>
      
      {/* Help Section */}
      <div className="mt-6 space-y-3">
        {/* Instructions */}
        <div className="p-4 bg-gradient-to-r from-orange-50 to-green-50 border-l-4 border-gov-blue-500 rounded-lg">
          <p className="text-sm text-gray-700">
            💡 <strong>How to use:</strong> First select your state from the dropdown, then choose your district. 
            Click "Fetch MGNREGA Data" to view employment statistics, expenditure, and monthly trends.
          </p>
          <p className="text-sm text-gray-600 mt-2">
            <strong>उपयोग कैसे करें:</strong> पहले ड्रॉपडाउन से अपना राज्य चुनें, फिर अपना जिला चुनें। 
            रोजगार आंकड़े, व्यय और मासिक रुझान देखने के लिए "डेटा प्राप्त करें" पर क्लिक करें।
          </p>
        </div>
        
        {/* Data Source Credit */}
        <div className="p-3 bg-gray-50 rounded-lg border border-gray-200">
          <p className="text-xs text-gray-600 text-center">
            🗺️ Geographic data from <a 
              href="https://github.com/aharnish-infotech/india-state-district-json" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-gov-blue-600 hover:underline font-medium"
            >
              India State-District JSON
            </a>
            {' | '}
            MGNREGA data from <a 
              href="https://data.gov.in" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-gov-blue-600 hover:underline font-medium"
            >
              data.gov.in
            </a>
          </p>
        </div>
      </div>
    </div>
  )
}