import React, { useEffect, useState } from 'react'

export default function WashTracker({ bookings, onAdvanceStatus }) {
  return (
    <div className="tracker-container">
      <div className="section-title">
        <div className="title-icon" style={{ backgroundColor: 'var(--leaf-green)' }}>
          <i className="fas fa-spinner"></i>
        </div>
        <h2>Live Wash Tracker</h2>
      </div>
      <p style={{ fontSize: '0.75rem', color: 'var(--storm-gray)', marginBottom: '0.8rem' }}>
        Track your vehicle's progress through the bay in real-time
      </p>

      {bookings.length === 0 ? (
        <p style={{ textAlign: 'center', fontSize: '0.85rem', color: 'var(--storm-gray)', padding: '1.5rem 0' }}>
          No active washes at the moment. Book one above!
        </p>
      ) : (
        <div className="tracker-list">
          {bookings.map((b, idx) => {
            const status = b.status || 'queued'
            return (
              <div key={idx} className="tracker-item">
                <div className="tracker-top">
                  <span className="tracker-title">
                    <i className="fas fa-car-side" style={{ color: 'var(--leaf-green)' }}></i>
                    <strong>{b.vehicle}</strong> ({b.name})
                  </span>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                    <span className={`tracker-status-text ${status}`}>
                      {status === 'queued' && 'Queued ⏳'}
                      {status === 'washing' && 'Washing 🧼'}
                      {status === 'drying' && 'Drying 💨'}
                      {status === 'ready' && 'Ready 🎉'}
                    </span>
                    {status !== 'ready' && (
                      <button
                        onClick={() => onAdvanceStatus(idx)}
                        title="Simulate wash step progress"
                        style={{
                          background: 'none',
                          border: 'none',
                          color: 'var(--warm-clay)',
                          cursor: 'pointer',
                          fontSize: '0.8rem',
                          padding: '0.2rem'
                        }}
                      >
                        <i className="fas fa-forward"></i>
                      </button>
                    )}
                  </div>
                </div>
                
                {/* Progress bar */}
                <div className="tracker-bar-bg" style={{ marginBottom: '0.5rem' }}>
                  <div className={`tracker-bar-fill ${status}`}></div>
                </div>
                
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.7rem', color: 'var(--storm-gray)' }}>
                  <span>Service: {b.service}</span>
                  <span>Time: {b.time}</span>
                </div>
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}
