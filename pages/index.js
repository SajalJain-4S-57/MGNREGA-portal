// pages/index.js
// Main landing page with real state-district data

import React, { useState } from 'react'
import Head from 'next/head'
import HeaderWithLogos from '../components/HeaderWithLogos'
import StateDistrictSelector from '../components/StateDistrictSelectorV2'
import MetricsCards from '../components/MetricsCards'
import PerformanceChart from '../components/PerformanceChart'
import LoadingSpinner from '../components/LoadingSpinner'
import { mapStateNameToAPIFormat } from '../utils/stateDistrictData'

export default function Home() {
  const [selectedState, setSelectedState] = useState('')
  const [selectedDistrict, setSelectedDistrict] = useState('')
  const [districtData, setDistrictData] = useState(null)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState(null)

  const handleStateChange = (state) => {
    setSelectedState(state)
    setSelectedDistrict('')
    setDistrictData(null)
    setError(null)
  }

  const handleDistrictChange = (district) => {
    setSelectedDistrict(district)
    setDistrictData(null)
    setError(null)
  }

  const fetchDistrictData = async () => {
    if (!selectedState || !selectedDistrict) {
      setError('Please select both state and district')
      return
    }

    setIsLoading(true)
    setError(null)
    setDistrictData(null)

    try {
      console.log(`📡 Fetching data for: ${selectedDistrict}, ${selectedState}`)
      
      // Map state name to API format
      const apiStateName = mapStateNameToAPIFormat(selectedState)
      console.log(`🔄 Mapped to API format: ${apiStateName}`)
      
      const response = await fetch(
        `/api/district/${encodeURIComponent(selectedDistrict)}?state=${encodeURIComponent(apiStateName)}`
      )
      
      if (!response.ok) {
        const errorData = await response.json()
        throw new Error(errorData.message || 'Failed to fetch data')
      }

      const result = await response.json()
      console.log('✅ Data fetched successfully')
      
      setDistrictData(result.data)
      
    } catch (err) {
      console.error('❌ Error:', err)
      setError(err.message || 'Unable to fetch district data. Please try again.')
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <>
      <Head>
        <title>Our Voice, Our Rights - MGNREGA Dashboard India</title>
        <meta name="description" content="MGNREGA Performance Dashboard for all Indian states and districts" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
        <meta property="og:title" content="Our Voice, Our Rights - MGNREGA Dashboard" />
        <meta property="og:description" content="Track MGNREGA performance across all Indian states and districts" />
        <meta property="og:type" content="website" />
        <meta name="theme-color" content="#1e40af" />
      </Head>

      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-green-50">
        <HeaderWithLogos />

        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="mb-8 bg-white rounded-xl shadow-lg p-6 border-l-4 border-gov-blue-600">
            <h2 className="text-xl font-bold text-gray-900 mb-2">
              Welcome to National MGNREGA Performance Dashboard
            </h2>
            <p className="text-lg text-gray-700 mb-2">
              राष्ट्रीय MGNREGA प्रदर्शन डैशबोर्ड में आपका स्वागत है
            </p>
            <p className="text-gray-600">
              Track employment generation, expenditure, and work completion across all states and districts of India. 
              This platform empowers citizens with transparent access to MGNREGA program data from every corner of the nation.
            </p>
            <p className="text-gray-600 mt-2">
              भारत के सभी राज्यों और जिलों में रोजगार सृजन, व्यय और कार्य पूर्णता को ट्रैक करें। 
              यह मंच देश के हर कोने से MGNREGA कार्यक्रम डेटा तक नागरिकों को पारदर्शी पहुंच प्रदान करता है।
            </p>
          </div>

          <StateDistrictSelector
            selectedState={selectedState}
            selectedDistrict={selectedDistrict}
            onStateChange={handleStateChange}
            onDistrictChange={handleDistrictChange}
            onFetchData={fetchDistrictData}
            isLoading={isLoading}
          />

          {error && (
            <div className="mt-6 p-4 bg-red-50 border-l-4 border-red-500 rounded-lg">
              <div className="flex items-start">
                <span className="text-2xl mr-3">⚠️</span>
                <div>
                  <h3 className="text-red-800 font-semibold">Error / त्रुटि</h3>
                  <p className="text-red-700 mt-1">{error}</p>
                  <button
                    onClick={fetchDistrictData}
                    className="mt-3 text-sm text-red-800 underline hover:text-red-900"
                  >
                    Try Again / पुनः प्रयास करें
                  </button>
                </div>
              </div>
            </div>
          )}

          {isLoading && <LoadingSpinner message={`Fetching data for ${selectedDistrict}, ${selectedState}...`} />}

          {!isLoading && districtData && (
            <>
              <MetricsCards data={districtData} />
              <PerformanceChart 
                data={districtData.monthly_data} 
                districtName={`${selectedDistrict}, ${selectedState}`}
              />
            </>
          )}

          {!isLoading && !districtData && !error && (
            <div className="mt-8 text-center py-16">
              <h3 className="text-2xl font-semibold text-gray-700 mb-2">
                Ready to Explore MGNREGA Data Across India
              </h3>
              <p className="text-lg text-gray-600 mb-1">
                पूरे भारत में MGNREGA डेटा देखने के लिए तैयार
              </p>
              <p className="text-gray-500 mt-4 max-w-2xl mx-auto">
                Select your state and district from the dropdowns above, then click "Fetch MGNREGA Data" to view 
                comprehensive performance metrics, expenditure details, and monthly trends for your area.
              </p>
            </div>
          )}

          <div className="mt-12 card">
            <h2 className="text-2xl font-bold text-gov-blue-700 mb-4">
              About MGNREGA
              <span className="block text-lg text-gray-600 mt-1">MGNREGA के बारे में</span>
            </h2>
            <div className="prose prose-lg max-w-none text-gray-700">
              <p>
                The Mahatma Gandhi National Rural Employment Guarantee Act (MGNREGA) is an Indian 
                labour law and social security measure that aims to guarantee the 'right to work'. 
                It provides at least 100 days of wage employment in a financial year to every rural 
                household whose adult members volunteer to do unskilled manual work.
              </p>
              <p className="mt-4">
                महात्मा गांधी राष्ट्रीय ग्रामीण रोजगार गारंटी अधिनियम (MGNREGA) एक भारतीय श्रम कानून और 
                सामाजिक सुरक्षा उपाय है जिसका उद्देश्य 'काम के अधिकार' की गारंटी देना है। यह प्रत्येक 
                ग्रामीण परिवार को एक वित्तीय वर्ष में कम से कम 100 दिनों का मजदूरी रोजगार प्रदान करता है।
              </p>
            </div>
          </div>
        </main>

        <footer className="bg-gov-blue-900 text-white mt-16 py-8">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div>
                <h3 className="font-semibold text-lg mb-2">Our Voice, Our Rights</h3>
                <p className="text-gray-300 text-sm">
                  Empowering citizens with transparent access to MGNREGA data across India
                </p>
              </div>
              <div>
                <h3 className="font-semibold text-lg mb-2">Data Sources</h3>
                <p className="text-gray-300 text-sm">
                  MGNREGA data: <a href="https://www.data.gov.in" className="underline hover:text-gov-orange-500" target="_blank" rel="noopener noreferrer">data.gov.in</a>
                  <br/>
                  Geographic data: <a href="https://github.com/aharnish-infotech/india-state-district-json" className="underline hover:text-gov-orange-500" target="_blank" rel="noopener noreferrer">GitHub</a>
                </p>
              </div>
              <div>
                <h3 className="font-semibold text-lg mb-2">Coverage</h3>
                <p className="text-gray-300 text-sm">
                  All 28 States + 8 Union Territories
                  <br/>
                  700+ Districts across India
                </p>
              </div>
            </div>
            <div className="mt-8 pt-8 border-t border-gov-blue-700 text-center text-sm text-gray-400">
              <p>© 2024 Our Voice, Our Rights — A platform by citizens, for a stronger India.</p>
              <p className="mt-2">Driven by the spirit of unity and accountability. Jai Hind !! </p>
            </div>
          </div>
        </footer>
      </div>
    </>
  )
}