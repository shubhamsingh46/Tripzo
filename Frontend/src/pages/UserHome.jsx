import React, { useState, useRef } from 'react'
import '../styles/userhome.scss'
import logo from '../../assests/Tripzo_log.jpg'
import { LocationSearchPanel } from '../Components/LocationSearchPanel'
import { SelectVehiclePanel } from '../Components/SelectVehiclePanel'
import { ConfirmRide } from '../Components/ConfirmRide'
import { LookingForDriver } from '../Components/LookingForDriver'
import { WaitingForDriver } from '../Components/WaitingForDriver'

export const UserHome = () => {
  const [isExpanded, setIsExpanded] = useState(false)
  const [pickUp, setPickUp] = useState('')
  const [destination, setDestination] = useState('')
  const [activeField, setActiveField] = useState(null) // 'pickup' | 'destination'
  const [showVehiclePanel, setShowVehiclePanel] = useState(false)
  const [showConfirmRide, setShowConfirmRide] = useState(false)
  const [showLookingForDriver, setShowLookingForDriver] = useState(false)
  const [showWaitingForDriver, setShowWaitingForDriver] = useState(false)
  const [selectedVehicle, setSelectedVehicle] = useState(null)
  const destinationRef = useRef(null)

  const handleFocus = (field) => {
    setIsExpanded(true)
    setActiveField(field)
  }

  const handleBlur = (e) => {
    if (!e.currentTarget.contains(e.relatedTarget)) {
      setIsExpanded(false)
    }
  }

  const handleSubmit = (e) => {
    e.preventDefault()
  }

  const handleLocationSelect = (loc) => {
    if (activeField === 'pickup') {
      setPickUp(loc.address)

      // Shift focus to destination field if it's still empty
      if (!destination) {
        setActiveField('destination')
        setTimeout(() => {
          destinationRef.current && destinationRef.current.focus()
        }, 0)
        return
      }
    }

    if (activeField === 'destination') {
      setDestination(loc.address)

      // Both fields are now filled → open vehicle panel
      if (pickUp) {
        setShowVehiclePanel(true)
      }
    }
  }

  // Called when a vehicle card is clicked (just highlights it)
  const handleVehicleSelect = (vehicle) => {
    setSelectedVehicle(vehicle)
  }

  // Called when "Confirm <Vehicle>" button is clicked inside SelectVehiclePanel
  const handleConfirmVehicle = (vehicle) => {
    setSelectedVehicle(vehicle)
    setShowVehiclePanel(false)
    setShowConfirmRide(true)
  }

  const handleBackToLocation = () => {
    setShowVehiclePanel(false)
  }

  const handleBackToVehicles = () => {
    setShowConfirmRide(false)
    setShowVehiclePanel(true)
  }

  // Called when "Confirm ride" is clicked inside ConfirmRide
  const handleRideConfirm = ({ vehicle, paymentMethod }) => {
    console.log('Ride confirmed:', vehicle, paymentMethod)
    setShowConfirmRide(false)
    setShowLookingForDriver(true)
  }

  const handleCancelSearch = () => {
    setShowLookingForDriver(false)
    setShowConfirmRide(true)
  }

  // Called once a driver is matched (currently simulated inside LookingForDriver)
  const handleDriverFound = () => {
    console.log('Driver found!')
    setShowLookingForDriver(false)
    setShowWaitingForDriver(true)
  }

  const handleCancelWaiting = () => {
    setShowWaitingForDriver(false)
    // Reset the whole flow back to the initial search state
    setPickUp('')
    setDestination('')
    setSelectedVehicle(null)
  }

  const isAnyPanelOpen =
    showVehiclePanel || showConfirmRide || showLookingForDriver || showWaitingForDriver

  return (
    <div className={`userhome ${isExpanded ? 'expanded' : ''}`}>

      {/* ── Map ── */}
      <div className="map-section">
        <img
          className="map-img"
          src="https://miro.medium.com/v2/resize:fit:1100/format:webp/0*gwMx05pqII5hbfmX.gif"
          alt="Map"
        />
      </div>

      {/* ── Logo ── */}
      <div className="logo-overlay">
        <img src={logo} alt="Tripzo Logo" />
      </div>

      {/* ── Trip panel ── */}
      <div className={`trip-panel ${isExpanded ? 'trip-panel--expanded' : ''}`}>
        <div className="trip-handle" />

        {!isAnyPanelOpen && (
          <div className="panel-header">
            <h4 className="trip-title">Find a trip</h4>
            <p className="trip-subtitle">Where are you headed today?</p>
          </div>
        )}

        {!isAnyPanelOpen && (
          <form
            className="trip-form"
            onBlur={handleBlur}
            onSubmit={handleSubmit}
          >
            <div className="inputs-card">
              <div className="input-wrap">
                <span className="dot dot--pickup" />
                <input
                  type="text"
                  placeholder="Add a pick-up location"
                  onFocus={() => handleFocus('pickup')}
                  value={pickUp}
                  onChange={(e) => {
                    setPickUp(e.target.value)
                  }}
                />
              </div>
              <div className="input-divider">
                <span className="divider-line" />
              </div>
              <div className="input-wrap">
                <span className="dot dot--dest" />
                <input
                  ref={destinationRef}
                  type="text"
                  placeholder="Enter your destination"
                  onFocus={() => handleFocus('destination')}
                  value={destination}
                  onChange={(e) => {
                    setDestination(e.target.value)
                  }}
                />
              </div>
            </div>

            {isExpanded && (
              <div className="location-panel">
                <LocationSearchPanel onSelect={handleLocationSelect} />
              </div>
            )}
          </form>
        )}

        {showVehiclePanel && (
          <SelectVehiclePanel
            onSelect={handleVehicleSelect}
            onBack={handleBackToLocation}
            onConfirm={handleConfirmVehicle}
          />
        )}

        {showConfirmRide && (
          <ConfirmRide
            vehicle={selectedVehicle}
            pickUp={pickUp}
            destination={destination}
            onConfirm={handleRideConfirm}
            onBack={handleBackToVehicles}
          />
        )}

        {showLookingForDriver && (
          <LookingForDriver
            vehicle={selectedVehicle}
            pickUp={pickUp}
            destination={destination}
            onCancel={handleCancelSearch}
            onDriverFound={handleDriverFound}
          />
        )}

        {showWaitingForDriver && (
          <WaitingForDriver
            vehicle={selectedVehicle}
            pickUp={pickUp}
            destination={destination}
            onCancel={handleCancelWaiting}
          />
        )}
      </div>
    </div>
  )
}