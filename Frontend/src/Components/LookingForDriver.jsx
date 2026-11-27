import React, { useEffect, useState } from 'react'
import '../styles/lookingForDriver.scss'

export const LookingForDriver = ({ vehicle, pickUp, destination, onCancel, onDriverFound }) => {
  const [dots, setDots] = useState('')

  // Animate the "Looking for a driver..." dots
  useEffect(() => {
    const interval = setInterval(() => {
      setDots((prev) => (prev.length >= 3 ? '' : prev + '.'))
    }, 500)
    return () => clearInterval(interval)
  }, [])

  // Simulate driver being found after a few seconds (replace with real socket/API call)
  useEffect(() => {
    const timeout = setTimeout(() => {
      onDriverFound && onDriverFound()
    }, 5000)
    return () => clearTimeout(timeout)
  }, [onDriverFound])

  return (
    <div className="looking-for-driver">
      <div className="lfd-animation">
        <div className="lfd-pulse-ring" />
        <div className="lfd-pulse-ring lfd-pulse-ring--delay" />
        <img className="lfd-vehicle-img" src={vehicle?.img} alt={vehicle?.name} />
      </div>

      <h4 className="lfd-title">Looking for a driver{dots}</h4>
      <p className="lfd-subtitle">This won't take long</p>

      <div className="lfd-trip-card">
        <div className="lfd-trip-row">
          <span className="lfd-icon lfd-icon--pickup" />
          <div className="lfd-trip-text">
            <h6>Pick-up</h6>
            <p>{pickUp || 'Not set'}</p>
          </div>
        </div>

        <div className="lfd-trip-divider" />

        <div className="lfd-trip-row">
          <span className="lfd-icon lfd-icon--dest" />
          <div className="lfd-trip-text">
            <h6>Destination</h6>
            <p>{destination || 'Not set'}</p>
          </div>
        </div>
      </div>

      <div className="lfd-vehicle-summary">
        <span>{vehicle?.name}</span>
        <span className="lfd-vehicle-price">
          ₹{vehicle?.price ? vehicle.price.toFixed(2) : '0.00'}
        </span>
      </div>

      <button type="button" className="lfd-cancel-btn" onClick={onCancel}>
        Cancel ride
      </button>
    </div>
  )
}