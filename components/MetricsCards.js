// components/MetricsCards.js
// Display key MGNREGA metrics in card format

import React from 'react'

/**
 * MetricsCards Component
 * Displays key performance indicators in colorful cards
 * 
 * @param {Object} data - MGNREGA data object containing metrics
 */
export default function MetricsCards({ data }) {
  // If no data, don't render anything
  if (!data) return null

  // Define metrics to display with icons and colors
  const metrics = [
    {
      title: 'Total Workers',
      titleHi: 'कुल श्रमिक',
      value: data.total_workers || 0,
      icon: '👷',
      color: 'border-blue-500',
      bgColor: 'bg-blue-50'
    },
    {
      title: 'Job Cards Issued',
      titleHi: 'जॉब कार्ड जारी',
      value: data.job_cards_issued || 0,
      icon: '📋',
      color: 'border-green-500',
      bgColor: 'bg-green-50'
    },
    {
      title: 'Total Households',
      titleHi: 'कुल परिवार',
      value: data.total_households || 0,
      icon: '🏠',
      color: 'border-purple-500',
      bgColor: 'bg-purple-50'
    },
    {
      title: 'Total Expenditure',
      titleHi: 'कुल व्यय',
      value: data.total_expenditure ? `₹${formatNumber(data.total_expenditure)}` : '₹0',
      icon: '💰',
      color: 'border-orange-500',
      bgColor: 'bg-orange-50'
    },
    {
      title: 'Works Completed',
      titleHi: 'कार्य पूर्ण',
      value: data.works_completed || 0,
      icon: '✅',
      color: 'border-teal-500',
      bgColor: 'bg-teal-50'
    },
    {
      title: 'Active Works',
      titleHi: 'सक्रिय कार्य',
      value: data.active_works || 0,
      icon: '🚧',
      color: 'border-yellow-500',
      bgColor: 'bg-yellow-50'
    }
  ]

  return (
    <div className="mt-8">
      <h2 className="text-2xl font-bold text-gov-blue-700 mb-6">
        Key Performance Indicators
        <span className="block text-lg text-gray-600 mt-1">प्रमुख प्रदर्शन संकेतक</span>
      </h2>
      
      {/* Grid of metric cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {metrics.map((metric, index) => (
          <div 
            key={index} 
            className={`metric-card ${metric.color} ${metric.bgColor}`}
          >
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <p className="text-sm font-medium text-gray-600 uppercase tracking-wide">
                  {metric.title}
                </p>
                <p className="text-xs text-gray-500 mt-1">
                  {metric.titleHi}
                </p>
                <p className="text-3xl font-bold text-gray-900 mt-2">
                  {formatNumber(metric.value)}
                </p>
              </div>
              <div className="text-4xl ml-4">
                {metric.icon}
              </div>
            </div>
          </div>
        ))}
      </div>
      
      {/* Data freshness indicator */}
      <div className="mt-6 p-4 bg-gray-100 rounded-lg border border-gray-300">
        <p className="text-sm text-gray-600 text-center">
          📅 Data updated as of: <strong>{new Date().toLocaleDateString('en-IN')}</strong>
          {' | '}
          डेटा अपडेट किया गया: <strong>{new Date().toLocaleDateString('hi-IN')}</strong>
        </p>
      </div>
    </div>
  )
}

/**
 * Format numbers with Indian number system (lakhs, crores)
 * @param {number|string} num - Number to format
 * @returns {string} Formatted number string
 */
function formatNumber(num) {
  if (typeof num === 'string' && num.startsWith('₹')) {
    return num // Already formatted with rupee symbol
  }
  
  const number = typeof num === 'string' ? parseFloat(num) : num
  
  if (isNaN(number)) return '0'
  
  // Format with Indian number system
  return number.toLocaleString('en-IN')
}