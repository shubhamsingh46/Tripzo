import React, { useState } from 'react'
import '../styles/selectVehiclePanel.scss'
import motoLogo from '../../assests/moto_logo.webp'
import autoLogo from '../../assests/auto_logo.jpg'

const vehicles = [
  {
    id: 'car',
    name: 'Car',
    desc: 'Affordable, comfortable rides',
    seats: 4,
    eta: '3 mins away',
    price: 193.2,
    img: 'https://swyft.pl/wp-content/uploads/2023/05/how-many-people-can-a-uberx-take.jpg',
  },
  {
    id: 'moto',
    name: 'Moto',
    desc: 'Affordable motorcycle rides',
    seats: 1,
    eta: '3 mins away',
    price: 65,
    img: motoLogo,
  },
  {
    id: 'auto',
    name: 'Auto',
    desc: 'Affordable auto rides',
    seats: 3,
    eta: '3 mins away',
    price: 118.6,
    img: autoLogo,
  },
]

export const SelectVehiclePanel = ({ onSelect, onBack, onConfirm }) => {
  const [selectedId, setSelectedId] = useState(null)

  const handleSelect = (vehicle) => {
    setSelectedId(vehicle.id)
    onSelect && onSelect(vehicle)
  }

  const handleConfirmClick = () => {
    if (!selectedId) return
    const vehicle = vehicles.find((v) => v.id === selectedId)
    onConfirm && onConfirm(vehicle)
  }

  return (
    <div className="select-vehicle-panel">
      <div className="svp-header">
        {onBack && (
          <button className="svp-back" onClick={onBack} type="button">
            <ion-icon name="arrow-back-outline" />
          </button>
        )}
        <h3 className="svp-title"><span>Choose a vehicle</span></h3>
      </div>

      <div className="svp-list">
        {vehicles.map((vehicle) => (
          <div
            key={vehicle.id}
            className={`svp-item ${selectedId === vehicle.id ? 'svp-item--active' : ''}`}
            onClick={() => handleSelect(vehicle)}
          >
            <img className="svp-img" src={vehicle.img} alt={vehicle.name} />
            <div className="svp-info">
              <div className="svp-info-top">
                <h5>{vehicle.name}</h5>
                <span className="svp-seats">
                  <ion-icon name="person" /> {vehicle.seats}
                </span>
              </div>
              <p className="svp-desc">{vehicle.desc}</p>
              <p className="svp-eta">{vehicle.eta}</p>
            </div>
            <div className="svp-price">₹{vehicle.price.toFixed(2)}</div>
          </div>
        ))}
      </div>

      <button
        type="button"
        className="svp-confirm-btn"
        disabled={!selectedId}
        onClick={handleConfirmClick}
      >
        Choose {selectedId ? vehicles.find((v) => v.id === selectedId).name : ''}
      </button>
    </div>
  )
}