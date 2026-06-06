import React, { useState, useEffect } from 'react'
import AddonsSelector, { ADDONS } from './components/AddonsSelector'
import WashTracker from './components/WashTracker'
import MPesaModal from './components/MPesaModal'

const SERVICES = [
  {
    id: "ext",
    name: "Exterior polish",
    price: 450,
    icon: "fa-spray-can-sparkles",
    desc: "hand wash, wax, tyre shine",
  },
  {
    id: "int",
    name: "Interior deep clean",
    price: 650,
    icon: "fa-wind",
    desc: "vacuum, dashboard, mats",
  },
  {
    id: "full",
    name: "Full detail",
    price: 1200,
    icon: "fa-gem",
    desc: "exterior + interior + engine bay",
  },
  {
    id: "prem",
    name: "Premium ceramic",
    price: 2500,
    icon: "fa-crown",
    desc: "ceramic coating, 6mo protection",
  },
]

const TIME_SLOTS = ["08:00", "10:00", "12:00", "14:00", "16:00"]

export default function App() {
  const [customerName, setCustomerName] = useState('')
  const [vehicleReg, setVehicleReg] = useState('')
  const [selectedServiceId, setSelectedServiceId] = useState('full')
  const [selectedTime, setSelectedTime] = useState('10:00')
  const [selectedAddons, setSelectedAddons] = useState([])
  const [bookings, setBookings] = useState([
    {
      name: "James",
      vehicle: "KCM 456B",
      service: "Full detail",
      time: "10:00",
      status: "drying",
      date: new Date().toLocaleDateString("en-KE")
    },
    {
      name: "Wanjiku",
      vehicle: "KDG 789P",
      service: "Exterior polish",
      time: "14:00",
      status: "washing",
      date: new Date().toLocaleDateString("en-KE")
    }
  ])
  const [recentBookings, setRecentBookings] = useState([
    {
      vehicle: "KCD 123Z",
      service: "Interior deep clean",
      time: "08:00"
    }
  ])

  const [showMPesaModal, setShowMPesaModal] = useState(false)

  // Auto-advance simulation ticker
  useEffect(() => {
    const interval = setInterval(() => {
      setBookings((prevBookings) => {
        let changed = false
        const next = prevBookings.map((b) => {
          if (b.status === 'queued') {
            changed = true
            return { ...b, status: 'washing' }
          }
          if (b.status === 'washing') {
            changed = true
            return { ...b, status: 'drying' }
          }
          if (b.status === 'drying') {
            changed = true
            // When moving to ready, keep it there or move to recent bookings in a real production flow.
            return { ...b, status: 'ready' }
          }
          return b
        })
        return changed ? next : prevBookings
      })
    }, 15000) // auto tick every 15s

    return () => clearInterval(interval)
  }, [])

  // Toggle addons
  const handleToggleAddon = (id) => {
    setSelectedAddons(prev => 
      prev.includes(id) ? prev.filter(a => a !== id) : [...prev, id]
    )
  }

  // Calculate pricing
  const currentService = SERVICES.find(s => s.id === selectedServiceId) || SERVICES[2]
  const addonsTotal = selectedAddons.reduce((acc, addonId) => {
    const addon = ADDONS.find(a => a.id === addonId)
    return acc + (addon ? addon.price : 0)
  }, 0)
  const totalAmount = currentService.price + addonsTotal

  // Manual fast-forward status step
  const handleAdvanceStatus = (index) => {
    setBookings((prev) => {
      const next = [...prev]
      const b = next[index]
      if (b.status === 'queued') b.status = 'washing'
      else if (b.status === 'washing') b.status = 'drying'
      else if (b.status === 'drying') b.status = 'ready'
      return next
    })
  }

  // Booking button validation trigger
  const handleBookClick = () => {
    if (!customerName.trim() || !vehicleReg.trim()) {
      alert("Tafadhali enter both your Name and Vehicle Registration number")
      return
    }
    setShowMPesaModal(true)
  }

  // Successful M-Pesa transaction
  const handlePaymentSuccess = (txId, phone) => {
    const newBooking = {
      name: customerName,
      vehicle: vehicleReg.toUpperCase(),
      service: currentService.name,
      time: selectedTime,
      status: 'queued',
      date: new Date().toLocaleDateString("en-KE")
    }

    setBookings(prev => [newBooking, ...prev])
    setRecentBookings(prev => [
      { vehicle: vehicleReg.toUpperCase(), service: currentService.name, time: selectedTime },
      ...prev
    ])

    // Reset forms
    setCustomerName('')
    setVehicleReg('')
    setSelectedAddons([])
    setShowMPesaModal(false)
  }

  return (
    <div className="carwash-app" id="majimotoApp">
      
      {/* HEADER HERO */}
      <div className="hero-section">
        <div className="brand-row">
          <div className="logo-icon">
            <i className="fas fa-droplet"></i>
          </div>
          <div className="brand-text">
            <h1>Majimoto</h1>
            <p>
              <i className="fas fa-map-pin"></i> Lang'ata Road, Nairobi • since 2018
            </p>
          </div>
        </div>
        <div className="stats-row">
          <div className="stat-bubble">
            <i className="fas fa-car"></i> {1240 + bookings.length}+ washes
          </div>
          <div className="stat-bubble">
            <i className="fas fa-star"></i> 4.9 (2.1k reviews)
          </div>
          <div className="stat-bubble">
            <i className="fas fa-clock"></i> Open 7am - 7pm
          </div>
        </div>
      </div>

      {/* DASHBOARD GRID */}
      <div className="dashboard-grid">
        
        {/* LEFT COLUMN: SERVICES & ADDONS */}
        <div>
          {/* SERVICES GRID */}
          <div className="section-title">
            <div className="title-icon">
              <i className="fas fa-hand-sparkles"></i>
            </div>
            <h2>Select Service</h2>
          </div>
          
          <div className="service-grid">
            {SERVICES.map((s) => {
              const isSelected = selectedServiceId === s.id
              return (
                <div 
                  key={s.id} 
                  className={`service-card ${isSelected ? 'selected' : ''}`}
                  onClick={() => setSelectedServiceId(s.id)}
                >
                  <div className="service-icon">
                    <i className={`fas ${s.icon}`}></i>
                  </div>
                  <div className="service-name">{s.name}</div>
                  <div className="service-price">
                    KSh {s.price}
                    <small>/{s.id === 'prem' ? 'one-off' : 'wash'}</small>
                  </div>
                  <div className="service-desc">{s.desc}</div>
                </div>
              )
            })}
          </div>

          {/* ADDONS SELECTOR */}
          <AddonsSelector 
            selectedAddons={selectedAddons} 
            onToggleAddon={handleToggleAddon} 
          />

          {/* LIVE TRACKER TRACKS */}
          <WashTracker 
            bookings={bookings} 
            onAdvanceStatus={handleAdvanceStatus} 
          />
        </div>

        {/* RIGHT COLUMN: BOOKING PANEL & RECENT HISTORY */}
        <div>
          <div className="booking-panel">
            <div className="panel-header">
              <h3>Secure Booking</h3>
              <span className="badge">Instant STK</span>
            </div>

            {/* Inputs */}
            <div className="form-group">
              <label htmlFor="customerName">Full Name</label>
              <input
                type="text"
                id="customerName"
                className="form-control"
                placeholder="e.g. Kelly Wanjiru"
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
              />
            </div>

            <div className="form-group">
              <label htmlFor="vehicleReg">Vehicle Registration</label>
              <input
                type="text"
                id="vehicleReg"
                className="form-control"
                placeholder="e.g. KDL 482A"
                value={vehicleReg}
                onChange={(e) => setVehicleReg(e.target.value)}
              />
            </div>

            {/* Time slot picker */}
            <div className="form-group">
              <label>Preferred Time Slot</label>
              <div className="time-slots">
                {TIME_SLOTS.map((t) => (
                  <span
                    key={t}
                    className={`time-slot ${selectedTime === t ? 'selected-slot' : ''}`}
                    onClick={() => setSelectedTime(t)}
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>

            {/* Summary */}
            <div className="booking-summary">
              <div className="summary-row">
                <span>Selected Service:</span>
                <strong>{currentService.name}</strong>
              </div>
              <div className="summary-row">
                <span>Base Price:</span>
                <span>KSh {currentService.price}</span>
              </div>
              {selectedAddons.length > 0 && (
                <div className="summary-row">
                  <span>Add-ons total:</span>
                  <span>KSh {addonsTotal}</span>
                </div>
              )}
              <div className="summary-row summary-total">
                <span>Total Due:</span>
                <span>KSh {totalAmount}</span>
              </div>
            </div>

            {/* Submit Button */}
            <button className="book-btn" onClick={handleBookClick}>
              <i className="fas fa-water" style={{ marginRight: "0.5rem" }}></i>
              Book & Pay With M-Pesa
            </button>

            {/* M-Pesa Direct simulated refund info */}
            <div className="cashout-section" style={{ borderTop: "2px solid #eeded1" }}>
              <button className="cashout-btn" onClick={() => alert("Withdrawal simulator: Balance is currently KSh 12,450. Withdrawal STK sent to your phone.")}>
                <i className="fas fa-mobile-alt"></i> Cash Out Earnings via M-Pesa
              </button>
              <p style={{ fontSize: "0.7rem", marginTop: "0.7rem", color: "#7c6e62", textAlign: "center" }}>
                withdraw merchant earnings directly to mobile money
              </p>
            </div>
          </div>

          {/* RECENT COMPLETED BOOKINGS LOG */}
          <div className="tracker-container" style={{ marginTop: '1.5rem' }}>
            <div className="section-title">
              <div className="title-icon" style={{ backgroundColor: 'var(--savanna-gold)', color: 'var(--deep-earth)' }}>
                <i className="fas fa-history"></i>
              </div>
              <h2>Recent Completed Washes</h2>
            </div>
            <ul className="recent-bookings-list">
              {recentBookings.map((b, idx) => (
                <li key={idx} className="recent-item">
                  <span>
                    <i className="fas fa-circle-check" style={{ color: 'var(--leaf-green)' }}></i>
                    {b.vehicle} • {b.service}
                  </span>
                  <span style={{ fontSize: '0.8rem', color: 'var(--leaf-green)', fontWeight: '600' }}>
                    {b.time}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>

      </div>

      {/* M-PESA CHECKOUT OVERLAY MODAL */}
      {showMPesaModal && (
        <MPesaModal
          totalAmount={totalAmount}
          onPaymentSuccess={handlePaymentSuccess}
          onClose={() => setShowMPesaModal(false)}
        />
      )}

    </div>
  )
}
