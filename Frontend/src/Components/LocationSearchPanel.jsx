import React from 'react'
import '../styles/locationSerachPanel.scss'

const sampleLocations = [
  {
    id: 1,
    title: 'Dharampeth',
    address: 'Dharampeth, Nagpur, Maharashtra',
  },
  {
    id: 2,
    title: 'Sitabuldi',
    address: 'Sitabuldi, Nagpur, Maharashtra',
  },
  {
    id: 3,
    title: 'Nagpur Railway Station',
    address: 'Station Road, Nagpur, Maharashtra',
  },
]

export const LocationSearchPanel = ({ onSelect }) => {
  return (
    <div className="location-search-panel">
      {sampleLocations.map((loc) => (
        <div
          key={loc.id}
          className="location-item"
          onMouseDown={(e) => e.preventDefault()} 
          onClick={() => onSelect && onSelect(loc)}
        >
          <span className="location-icon">
            <ion-icon name="location-outline" />
          </span>
          <div className="location-text">
            <h4>{loc.title}</h4>
            <p>{loc.address}</p>
          </div>
        </div>
      ))}
    </div>
  )
}