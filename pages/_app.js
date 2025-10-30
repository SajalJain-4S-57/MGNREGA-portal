// pages/_app.js
// Root application component that wraps all pages

import '../styles/globals.css'

/**
 * Main App Component
 * This wraps all pages and applies global styles
 * 
 * @param {Object} Component - The active page component
 * @param {Object} pageProps - Props passed to the page
 */
export default function App({ Component, pageProps }) {
  return <Component {...pageProps} />
}