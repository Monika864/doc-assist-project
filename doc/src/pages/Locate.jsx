import React from 'react'
import LocationMap from '../components/LocationMap'
import '../styles/Locate.css'

const Locate = () => {
  return (
    <div className="locate-page">
      <div className="page-header">
        <h2>🗺️ Locate Government Services</h2>
        <p>Find nearby government offices, banks, ATMs, and post offices with enhanced visual highlighting</p>
      </div>
      <div className="location-content">
        <LocationMap />
      </div>
    </div>
  )
}

export default Locate
