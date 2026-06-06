import React from 'react'

export const ADDONS = [
  { id: 'engine', name: 'Engine Bay Shine', price: 200, desc: 'Detailed engine cleanup and protective coat' },
  { id: 'undercoat', name: 'Undercoat Protection', price: 300, desc: 'Guards against rust and Savanna mud' },
  { id: 'fragrance', name: 'Premium Fragrance', price: 100, desc: 'Kenyan jasmine or sandalwood air mist' }
]

export default function AddonsSelector({ selectedAddons, onToggleAddon }) {
  return (
    <div className="addons-container">
      <div className="section-title">
        <div className="title-icon">
          <i className="fas fa-plus"></i>
        </div>
        <h2>Select Add-ons</h2>
      </div>
      <p style={{ fontSize: '0.75rem', color: 'var(--storm-gray)', marginBottom: '0.6rem' }}>
        Add extra care to your wash service
      </p>
      <div className="addons-list">
        {ADDONS.map((addon) => {
          const isSelected = selectedAddons.includes(addon.id)
          return (
            <div
              key={addon.id}
              className={`addon-item ${isSelected ? 'selected' : ''}`}
              onClick={() => onToggleAddon(addon.id)}
            >
              <div className="addon-left">
                <input
                  type="checkbox"
                  className="addon-checkbox"
                  checked={isSelected}
                  onChange={() => {}} // handled by div click
                />
                <div>
                  <span className="addon-name">{addon.name}</span>
                  <div style={{ fontSize: '0.7rem', color: 'var(--storm-gray)', fontWeight: '400' }}>
                    {addon.desc}
                  </div>
                </div>
              </div>
              <span className="addon-price">+ KSh {addon.price}</span>
            </div>
          )
        })}
      </div>
    </div>
  )
}
