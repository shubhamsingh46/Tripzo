import React from 'react'
import '../styles/waitingForDriver.scss'

export const WaitingForDriver = ({ vehicle, pickUp, destination, onCancel }) => {
  // Sample driver info — replace with real data from backend once available
  const driver = {
    name: 'Rakesh Sharma',
    rating: 4.8,
    vehicleNumber: 'MH 31 AB 4521',
    vehicleModel: 'Maruti Swift Dzire',
    eta: '2 mins away',
    otp: '4821',
    photo: 'https://randomuser.me/api/portraits/men/32.jpg',
  }

  return (
    <div className="waiting-for-driver">
      <div className="wfd-eta-banner">
        <span className="wfd-eta-dot" />
        Driver arriving in <strong>{driver.eta}</strong>
      </div>

      {/* ── Driver profile card ── */}
      <div className="wfd-driver-card">
        <img className="wfd-driver-photo" src={driver.photo} alt={driver.name} />
        <div className="wfd-driver-info">
          <h5>{driver.name}</h5>
          <p className="wfd-driver-rating">
            <ion-icon name="star" /> {driver.rating}
          </p>
        </div>

        <div className="wfd-actions">
          <button type="button" className="wfd-action-btn" aria-label="Call driver">
            <ion-icon name="call" />
          </button>
          <button type="button" className="wfd-action-btn" aria-label="Message driver">
            <ion-icon name="chatbubble-ellipses" />
          </button>
        </div>
      </div>

      {/* ── Vehicle info ── */}
      <div className="wfd-vehicle-card">
        <img className="wfd-vehicle-img" src={vehicle?.img} alt={vehicle?.name} />
        <div className="wfd-vehicle-info">
          <h6>{driver.vehicleModel}</h6>
          <p>{vehicle?.name}</p>
        </div>
        <div className="wfd-vehicle-number">{driver.vehicleNumber}</div>
      </div>

      {/* ── OTP ── */}
      <div className="wfd-otp-card">
        <div className="wfd-otp-text">
          <h6>Share OTP with driver</h6>
          <p>To start your trip</p>
        </div>
        <div className="wfd-otp-value">
          {driver.otp.split('').map((digit, i) => (
            <span key={i} className="wfd-otp-digit">{digit}</span>
          ))}
        </div>
      </div>

      {/* ── Trip summary ── */}
      <div className="wfd-trip-card">
        <div className="wfd-trip-row">
          <span className="wfd-icon wfd-icon--pickup" />
          <div className="wfd-trip-text">
            <h6>Pick-up</h6>
            <p>{pickUp || 'Not set'}</p>
          </div>
        </div>

        <div className="wfd-trip-divider" />

        <div className="wfd-trip-row">
          <span className="wfd-icon wfd-icon--dest" />
          <div className="wfd-trip-text">
            <h6>Destination</h6>
            <p>{destination || 'Not set'}</p>
          </div>
        </div>
      </div>

      <button type="button" className="wfd-cancel-btn" onClick={onCancel}>
        Cancel ride
      </button>
    </div>
  )
}