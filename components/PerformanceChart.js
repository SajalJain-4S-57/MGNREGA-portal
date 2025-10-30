// components/PerformanceChart.js
// Line chart showing MGNREGA performance trends over time

import React from 'react'
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts'

/**
 * PerformanceChart Component
 * Displays monthly performance trends using Recharts
 * 
 * @param {Array} data - Array of monthly data objects
 * @param {string} districtName - Name of selected district
 */
export default function PerformanceChart({ data, districtName }) {
  // If no data, show placeholder
  if (!data || data.length === 0) {
    return (
      <div className="mt-8 card">
        <h2 className="text-2xl font-bold text-gov-blue-700 mb-4">
          Monthly Performance Trends
          <span className="block text-lg text-gray-600 mt-1">मासिक प्रदर्शन रुझान</span>
        </h2>
        <div className="py-12 text-center">
          <p className="text-gray-500 text-lg">
            📊 No trend data available for visualization
          </p>
          <p className="text-gray-400 mt-2">
            चार्ट के लिए डेटा उपलब्ध नहीं है
          </p>
        </div>
      </div>
    )
  }

  // Prepare data for chart - last 12 months
  const chartData = prepareChartData(data)

  return (
    <div className="mt-8 card">
      <h2 className="text-2xl font-bold text-gov-blue-700 mb-4">
        Monthly Performance Trends - {districtName}
        <span className="block text-lg text-gray-600 mt-1">
          मासिक प्रदर्शन रुझान - {districtName}
        </span>
      </h2>
      
      {/* Line Chart for Workers */}
      <div className="mb-8">
        <h3 className="text-lg font-semibold text-gray-700 mb-4">
          👷 Workers Employed (श्रमिक नियुक्त)
        </h3>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
            <XAxis 
              dataKey="month" 
              stroke="#6b7280"
              style={{ fontSize: '14px' }}
            />
            <YAxis 
              stroke="#6b7280"
              style={{ fontSize: '14px' }}
            />
            <Tooltip 
              contentStyle={{ 
                backgroundColor: '#fff', 
                border: '1px solid #d1d5db',
                borderRadius: '8px',
                fontSize: '14px'
              }}
            />
            <Legend 
              wrapperStyle={{ fontSize: '14px', paddingTop: '20px' }}
            />
            <Line 
              type="monotone" 
              dataKey="workers" 
              stroke="#2563eb" 
              strokeWidth={3}
              dot={{ fill: '#2563eb', r: 5 }}
              activeDot={{ r: 7 }}
              name="Workers Employed"
            />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Bar Chart for Expenditure */}
      <div>
        <h3 className="text-lg font-semibold text-gray-700 mb-4">
          💰 Monthly Expenditure (मासिक व्यय)
        </h3>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
            <XAxis 
              dataKey="month" 
              stroke="#6b7280"
              style={{ fontSize: '14px' }}
            />
            <YAxis 
              stroke="#6b7280"
              style={{ fontSize: '14px' }}
              tickFormatter={(value) => `₹${(value / 100000).toFixed(1)}L`}
            />
            <Tooltip 
              contentStyle={{ 
                backgroundColor: '#fff', 
                border: '1px solid #d1d5db',
                borderRadius: '8px',
                fontSize: '14px'
              }}
              formatter={(value) => [`₹${value.toLocaleString('en-IN')}`, 'Expenditure']}
            />
            <Legend 
              wrapperStyle={{ fontSize: '14px', paddingTop: '20px' }}
            />
            <Bar 
              dataKey="expenditure" 
              fill="#f59e0b" 
              name="Expenditure (₹)"
              radius={[8, 8, 0, 0]}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Performance Summary */}
      <div className="mt-6 p-4 bg-gradient-to-r from-blue-50 to-green-50 rounded-lg border-2 border-gov-blue-300">
        <h4 className="font-semibold text-gov-blue-700 mb-2">
          📈 Performance Summary / प्रदर्शन सारांश
        </h4>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-sm">
          <div>
            <p className="text-gray-600">Average Workers/Month</p>
            <p className="text-xl font-bold text-gray-900">
              {calculateAverage(chartData, 'workers')}
            </p>
          </div>
          <div>
            <p className="text-gray-600">Total Expenditure</p>
            <p className="text-xl font-bold text-gray-900">
              ₹{calculateTotal(chartData, 'expenditure').toLocaleString('en-IN')}
            </p>
          </div>
          <div>
            <p className="text-gray-600">Trend</p>
            <p className="text-xl font-bold text-gray-900">
              {calculateTrend(chartData, 'workers')}
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

/**
 * Prepare data for chart visualization
 * Generates sample monthly data - replace with actual API data parsing
 */
function prepareChartData(data) {
  // This is a sample data generator
  // In production, parse actual monthly data from API response
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
  const currentMonth = new Date().getMonth()
  
  // Generate last 12 months of data
  return Array.from({ length: 12 }, (_, i) => {
    const monthIndex = (currentMonth - 11 + i + 12) % 12
    return {
      month: months[monthIndex],
      workers: Math.floor(Math.random() * 5000) + 2000,
      expenditure: Math.floor(Math.random() * 10000000) + 5000000,
      works: Math.floor(Math.random() * 100) + 50
    }
  })
}

/**
 * Calculate average value from chart data
 */
function calculateAverage(data, key) {
  if (!data || data.length === 0) return 0
  const sum = data.reduce((acc, item) => acc + (item[key] || 0), 0)
  return Math.round(sum / data.length).toLocaleString('en-IN')
}

/**
 * Calculate total value from chart data
 */
function calculateTotal(data, key) {
  if (!data || data.length === 0) return 0
  return data.reduce((acc, item) => acc + (item[key] || 0), 0)
}

/**
 * Calculate trend (increasing/decreasing/stable)
 */
function calculateTrend(data, key) {
  if (!data || data.length < 2) return 'N/A'
  
  const firstHalf = data.slice(0, 6)
  const secondHalf = data.slice(6, 12)
  
  const firstAvg = firstHalf.reduce((acc, item) => acc + (item[key] || 0), 0) / firstHalf.length
  const secondAvg = secondHalf.reduce((acc, item) => acc + (item[key] || 0), 0) / secondHalf.length
  const change = ((secondAvg - firstAvg) / firstAvg) * 100
  
  if (change > 5) return '📈 Increasing'
  if (change < -5) return '📉 Decreasing'
  return '➡️ Stable'
}