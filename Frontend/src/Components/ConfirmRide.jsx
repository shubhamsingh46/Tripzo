import React, { useState } from 'react'
import '../styles/confirmRide.scss'

const paymentMethods = [
  { id: 'cash', label: 'Cash' },
  { id: 'upi', label: 'UPI' },
  { id: 'card', label: 'Card' },
]

export const ConfirmRide = ({ vehicle, pickUp, destination, onConfirm, onBack }) => {
  const [selectedPayment, setSelectedPayment] = useState('cash')

  // Sample driver info — replace with real data from backend once available
  const driver = {
    name: 'Rakesh Sharma',
    rating: 4.8,
    vehicleNumber: 'MH 31 AB 4521',
    eta: '3 mins away',
  }

  const handleConfirm = () => {
    onConfirm && onConfirm({ vehicle, paymentMethod: selectedPayment })
  }

  return (
    <div className="confirm-ride">
      <div className="cr-header">
        {onBack && (
          <button className="cr-back" onClick={onBack} type="button">
            <ion-icon name="arrow-back-outline" />
          </button>
        )}
        <h4 className="cr-title"><span>Confirm your ride</span></h4>
      </div>

      {/* ── Vehicle & driver card ── */}
      <div className="cr-vehicle-card">
        <img className="cr-vehicle-img" src={vehicle?.img} alt={vehicle?.name} />
        <div className="cr-vehicle-info">
          <h5>{vehicle?.name}</h5>
          <p className="cr-driver-name">{driver.name}</p>
          <p className="cr-driver-rating">
            <ion-icon name="star" /> {driver.rating}
          </p>
        </div>
        <div className="cr-vehicle-number">{driver.vehicleNumber}</div>
      </div>

      {/* ── Driver location / ETA ── */}
      <div className="cr-location-card">
        <div className="cr-location-row">
          <span className="cr-icon cr-icon--driver">
            <ion-icon name="car-outline" />
          </span>
          <div className="cr-location-text">
            <h6>Driver location</h6>
            <p>{driver.eta}</p>
          </div>
        </div>

        <div className="cr-location-divider" />

        <div className="cr-location-row">
          <span className="cr-icon cr-icon--pickup" />
          <div className="cr-location-text">
            <h6>Pick-up</h6>
            <p>{pickUp || 'Not set'}</p>
          </div>
        </div>

        <div className="cr-location-row">
          <span className="cr-icon cr-icon--dest" />
          <div className="cr-location-text">
            <h6>Destination</h6>
            <p>{destination || 'Not set'}</p>
          </div>
        </div>
      </div>

      {/* ── Payment ── */}
      <div className="cr-payment-card">
        <h6 className="cr-payment-title">Payment method</h6>
        <div className="cr-payment-options">
          {paymentMethods.map((method) => (
            <button
              key={method.id}
              type="button"
              className={`cr-payment-btn ${selectedPayment === method.id ? 'cr-payment-btn--active' : ''}`}
              onClick={() => setSelectedPayment(method.id)}
            >
              {method.label}
            </button>
          ))}
        </div>
        <div className="cr-payment-total">
          <span>Total fare</span>
          <span className="cr-payment-amount">
            ₹{vehicle?.price ? vehicle.price.toFixed(2) : '0.00'}
          </span>
        </div>
      </div>

      <button type="button" className="cr-confirm-btn" onClick={handleConfirm}>
        Confirm ride
      </button>
    </div>
  )
}