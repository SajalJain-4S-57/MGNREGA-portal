// utils/stateDistrictData.js
// Utility to load and process state-district data from JSON

import stateDistrictJSON from '../data/India-State-District.json'

/**
 * Get all states from the JSON data
 * Normalized to match data.gov.in API format (UPPERCASE)
 */
export function getAllStates() {
  return stateDistrictJSON.map(stateObj => ({
    name: stateObj.state,
    nameUpper: stateObj.state.toUpperCase(),
    code: stateObj.state.toLowerCase().replace(/\s+/g, '-')
  }))
}

/**
 * Get districts for a specific state
 * @param {string} stateName - Name of the state (any case)
 * @returns {Array} Array of district names
 */
export function getDistrictsByState(stateName) {
  if (!stateName) return []
  
  // Normalize state name for comparison
  const normalizedStateName = stateName.toLowerCase().trim()
  
  // Find the state object
  const stateObj = stateDistrictJSON.find(s => 
    s.state.toLowerCase() === normalizedStateName
  )
  
  if (!stateObj || !stateObj.districts) {
    console.warn(`No districts found for state: ${stateName}`)
    return []
  }
  
  // Return sorted districts
  return stateObj.districts.sort()
}

/**
 * Map state names from JSON format to data.gov.in API format
 * The API uses specific naming conventions
 */
export function mapStateNameToAPIFormat(stateName) {
  const mappings = {
    'Andaman and Nicobar Islands': 'ANDAMAN AND NICOBAR',
    'Andhra Pradesh': 'ANDHRA PRADESH',
    'Arunachal Pradesh': 'ARUNACHAL PRADESH',
    'Assam': 'ASSAM',
    'Bihar': 'BIHAR',
    'Chandigarh': 'CHANDIGARH',
    'Chhattisgarh': 'CHHATTISGARH',
    'Dadra and Nagar Haveli and Daman and Diu': 'DN HAVELI AND DD',
    'Delhi': 'DELHI',
    'Goa': 'GOA',
    'Gujarat': 'GUJARAT',
    'Haryana': 'HARYANA',
    'Himachal Pradesh': 'HIMACHAL PRADESH',
    'Jammu and Kashmir': 'JAMMU AND KASHMIR',
    'Jharkhand': 'JHARKHAND',
    'Karnataka': 'KARNATAKA',
    'Kerala': 'KERALA',
    'Ladakh': 'LADAKH',
    'Lakshadweep': 'LAKSHADWEEP',
    'Madhya Pradesh': 'MADHYA PRADESH',
    'Maharashtra': 'MAHARASHTRA',
    'Manipur': 'MANIPUR',
    'Meghalaya': 'MEGHALAYA',
    'Mizoram': 'MIZORAM',
    'Nagaland': 'NAGALAND',
    'Odisha': 'ODISHA',
    'Puducherry': 'PUDUCHERRY',
    'Punjab': 'PUNJAB',
    'Rajasthan': 'RAJASTHAN',
    'Sikkim': 'SIKKIM',
    'Tamil Nadu': 'TAMIL NADU',
    'Telangana': 'TELANGANA',
    'Tripura': 'TRIPURA',
    'Uttar Pradesh': 'UTTAR PRADESH',
    'Uttarakhand': 'UTTARAKHAND',
    'West Bengal': 'WEST BENGAL'
  }
  
  return mappings[stateName] || stateName.toUpperCase()
}

/**
 * Get total count of states and districts
 */
export function getStats() {
  const states = getAllStates()
  const totalDistricts = stateDistrictJSON.reduce((sum, state) => 
    sum + (state.districts ? state.districts.length : 0), 0
  )
  
  return {
    totalStates: states.length,
    totalDistricts: totalDistricts
  }
}

/**
 * Search districts across all states
 * @param {string} query - Search query
 * @returns {Array} Array of matching districts with their states
 */
export function searchDistricts(query) {
  if (!query || query.length < 2) return []
  
  const normalizedQuery = query.toLowerCase()
  const results = []
  
  stateDistrictJSON.states.forEach(stateObj => {
    if (stateObj.districts) {
      stateObj.districts.forEach(district => {
        if (district.toLowerCase().includes(normalizedQuery)) {
          results.push({
            district: district,
            state: stateObj.state,
            stateAPI: mapStateNameToAPIFormat(stateObj.state)
          })
        }
      })
    }
  })
  
  return results.slice(0, 20) // Limit to 20 results
}