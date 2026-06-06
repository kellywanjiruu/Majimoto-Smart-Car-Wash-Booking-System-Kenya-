import React, { useState, useEffect } from 'react'

export default function MPesaModal({ totalAmount, onPaymentSuccess, onClose }) {
  const [phoneNumber, setPhoneNumber] = useState('')
  const [phoneError, setPhoneError] = useState('')
  const [paymentStep, setPaymentStep] = useState('phone-input') // 'phone-input', 'sending-stk', 'pin-prompt', 'success'
  const [pinDigits, setPinDigits] = useState([])
  const [transactionId, setTransactionId] = useState('')

  // Generate random transaction ID on success
  useEffect(() => {
    if (paymentStep === 'success') {
      const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789'
      let tid = 'R'
      for (let i = 0; i < 9; i++) {
        tid += chars.charAt(Math.floor(Math.random() * chars.length))
      }
      setTransactionId(tid)
    }
  }, [paymentStep])

  // Validate Kenyan format: +254..., 07..., 01...
  const handleSendSTK = (e) => {
    e.preventDefault()
    const cleanNum = phoneNumber.trim()
    const formatRegex = /^(?:254|\+254|0)?(7|1)\d{8}$/
    
    if (!formatRegex.test(cleanNum)) {
      setPhoneError('Please enter a valid Kenyan number (e.g., 0712345678 or 254712345678)')
      return
    }

    setPhoneError('')
    setPaymentStep('sending-stk')

    // Simulate STK Push delivery delay
    setTimeout(() => {
      setPaymentStep('pin-prompt')
    }, 2200)
  }

  // Keypad click handler for PIN entry
  const handleKeypadClick = (num) => {
    if (pinDigits.length < 4) {
      const newDigits = [...pinDigits, num]
      setPinDigits(newDigits)
      
      // Auto-submit when 4 digits are entered
      if (newDigits.length === 4) {
        setTimeout(() => {
          setPaymentStep('success')
        }, 1200)
      }
    }
  }

  // Clear last PIN digit
  const handleBackspace = () => {
    setPinDigits(pinDigits.slice(0, -1))
  }

  return (
    <div className="modal-overlay">
      <div className="modal-content">
        
        {/* CLOSE BUTTON */}
        {paymentStep !== 'success' && paymentStep !== 'sending-stk' && (
          <button 
            onClick={onClose}
            style={{
              position: 'absolute',
              top: '1.2rem',
              right: '1.2rem',
              background: 'none',
              border: 'none',
              color: 'var(--storm-gray)',
              fontSize: '1.4rem',
              cursor: 'pointer'
            }}
          >
            &times;
          </button>
        )}

        {/* STEP 1: PHONE NUMBER INPUT */}
        {paymentStep === 'phone-input' && (
          <div>
            <div style={{ textAlign: 'center', marginBottom: '1.5rem' }}>
              <div style={{ 
                width: '64px', 
                height: '64px', 
                borderRadius: '20px', 
                backgroundColor: '#eaf7e6', 
                display: 'inline-flex',
                alignItems: 'center', 
                justifyContent: 'center',
                color: 'var(--mpesa-green)',
                fontSize: '2rem',
                marginBottom: '0.8rem'
              }}>
                <i className="fas fa-mobile-screen"></i>
              </div>
              <h2 style={{ color: 'var(--deep-earth)', fontSize: '1.4rem' }}>M-Pesa STK Push</h2>
              <p style={{ color: 'var(--storm-gray)', fontSize: '0.8rem', marginTop: '0.2rem' }}>
                Initiate a secure mobile money checkout
              </p>
            </div>

            <form onSubmit={handleSendSTK}>
              <div className="form-group">
                <label style={{ color: 'var(--mpesa-green)', fontWeight: '700' }}>M-Pesa Phone Number</label>
                <input
                  type="text"
                  className="form-control"
                  placeholder="e.g., 0712345678"
                  value={phoneNumber}
                  onChange={(e) => setPhoneNumber(e.target.value)}
                  required
                  style={{ border: phoneError ? '2px solid var(--warm-clay)' : '1.5px solid #e5d9ce' }}
                />
                {phoneError && (
                  <p style={{ color: 'var(--warm-clay)', fontSize: '0.75rem', marginTop: '0.4rem', fontWeight: '500' }}>
                    <i className="fas fa-circle-exclamation" style={{ marginRight: '0.3rem' }}></i>
                    {phoneError}
                  </p>
                )}
              </div>

              <div className="booking-summary" style={{ margin: '1rem 0 1.5rem 0' }}>
                <div className="summary-row" style={{ marginBottom: 0 }}>
                  <span>Amount to Charge:</span>
                  <strong style={{ color: 'var(--leaf-green)' }}>KSh {totalAmount}</strong>
                </div>
              </div>

              <button type="submit" className="book-btn" style={{ backgroundColor: 'var(--mpesa-green)', borderColor: '#3ba023', boxShadow: '0 8px 20px -8px var(--mpesa-green)' }}>
                <i className="fas fa-paper-plane" style={{ marginRight: '0.5rem' }}></i> Send STK Push
              </button>
            </form>
          </div>
        )}

        {/* STEP 2: SENDING ANIMATION */}
        {paymentStep === 'sending-stk' && (
          <div style={{ textAlign: 'center', padding: '2rem 0' }}>
            <div style={{ position: 'relative', width: '80px', height: '80px', margin: '0 auto 1.5rem' }}>
              <div className="logo-icon" style={{ 
                width: '80px', 
                height: '80px', 
                backgroundColor: 'var(--cream-light)',
                border: '4px solid var(--mpesa-green)',
                color: 'var(--mpesa-green)',
                animation: 'gentleFloat 2s ease-in-out infinite'
              }}>
                <i className="fas fa-cloud-arrow-up" style={{ fontSize: '2.5rem' }}></i>
              </div>
            </div>
            <h3 style={{ color: 'var(--deep-earth)', fontSize: '1.2rem', marginBottom: '0.5rem' }}>Sending STK Push Request</h3>
            <p style={{ color: 'var(--storm-gray)', fontSize: '0.8rem' }}>
              Please check your phone for the M-Pesa prompt...
            </p>
            <div style={{ marginTop: '1.5rem', display: 'flex', justifyContent: 'center', gap: '6px' }}>
              <span className="dot" style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: 'var(--mpesa-green)', display: 'inline-block' }}></span>
              <span className="dot" style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: 'var(--mpesa-green)', display: 'inline-block', opacity: '0.6' }}></span>
              <span className="dot" style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: 'var(--mpesa-green)', display: 'inline-block', opacity: '0.3' }}></span>
            </div>
          </div>
        )}

        {/* STEP 3: INTERACTIVE SMARTPHONE PIN PROMPT */}
        {paymentStep === 'pin-prompt' && (
          <div>
            <div style={{ textAlign: 'center', marginBottom: '0.8rem' }}>
              <span className="badge" style={{ backgroundColor: 'var(--warm-clay)', marginBottom: '0.5rem' }}>SIMULATOR</span>
              <h3 style={{ color: 'var(--deep-earth)', fontSize: '1.1rem' }}>Enter PIN on Virtual Phone</h3>
              <p style={{ color: 'var(--storm-gray)', fontSize: '0.75rem' }}>
                Simulate the Safaricom STK checkout overlay below
              </p>
            </div>

            {/* Smart Phone Shell */}
            <div className="phone-frame">
              <div className="phone-screen">
                <div className="mpesa-prompt-header">
                  M-PESA
                </div>
                <div className="mpesa-prompt-body">
                  Do you want to pay <strong>Majimoto Car Wash</strong> KSh {totalAmount}?
                </div>

                {/* PIN dots display */}
                <div className="mpesa-pin-inputs">
                  <div className={`pin-dot ${pinDigits.length >= 1 ? 'filled' : ''}`}></div>
                  <div className={`pin-dot ${pinDigits.length >= 2 ? 'filled' : ''}`}></div>
                  <div className={`pin-dot ${pinDigits.length >= 3 ? 'filled' : ''}`}></div>
                  <div className={`pin-dot ${pinDigits.length >= 4 ? 'filled' : ''}`}></div>
                </div>

                {pinDigits.length === 4 ? (
                  <p style={{ fontSize: '0.75rem', color: 'var(--mpesa-green)', fontWeight: '600', padding: '0.5rem' }}>
                    <i className="fas fa-circle-notch fa-spin"></i> Processing PIN checkout...
                  </p>
                ) : (
                  <p style={{ fontSize: '0.7rem', color: '#666', fontStyle: 'italic', marginBottom: '0.6rem' }}>
                    Enter any 4-digit PIN below
                  </p>
                )}

                {/* Keypad */}
                <div className="phone-keypad">
                  {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((num) => (
                    <button key={num} type="button" className="keypad-btn" onClick={() => handleKeypadClick(num)} disabled={pinDigits.length >= 4}>
                      {num}
                    </button>
                  ))}
                  <button type="button" className="keypad-btn" style={{ fontSize: '0.8rem', color: 'var(--warm-clay)' }} onClick={onClose}>
                    Cancel
                  </button>
                  <button key={0} type="button" className="keypad-btn" onClick={() => handleKeypadClick(0)} disabled={pinDigits.length >= 4}>
                    0
                  </button>
                  <button type="button" className="keypad-btn" style={{ fontSize: '0.85rem' }} onClick={handleBackspace} disabled={pinDigits.length === 0}>
                    <i className="fas fa-backspace"></i>
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* STEP 4: TRANSACTION SUCCESS / RECEIPT */}
        {paymentStep === 'success' && (
          <div style={{ textAlign: 'center' }}>
            <div style={{ 
              width: '72px', 
              height: '72px', 
              borderRadius: '50%', 
              backgroundColor: '#eaf7e6', 
              display: 'inline-flex',
              alignItems: 'center', 
              justifyContent: 'center',
              color: 'var(--mpesa-green)',
              fontSize: '2.5rem',
              marginBottom: '1rem',
              boxShadow: '0 8px 24px -6px var(--mpesa-green)',
              animation: 'scaleUp 0.4s ease-out'
            }}>
              <i className="fas fa-check-circle"></i>
            </div>
            
            <h2 style={{ color: 'var(--deep-earth)', fontSize: '1.4rem' }}>Payment Successful!</h2>
            <p style={{ color: 'var(--storm-gray)', fontSize: '0.8rem', marginTop: '0.2rem' }}>
              STK confirmation received by Majimoto Smart System
            </p>

            {/* Receipt details */}
            <div className="receipt-box">
              <div className="receipt-row">
                <span>Receipt Number:</span>
                <strong>{transactionId}</strong>
              </div>
              <div className="receipt-row">
                <span>Charged To:</span>
                <strong>{phoneNumber}</strong>
              </div>
              <div className="receipt-row">
                <span>Merchant:</span>
                <strong>Majimoto Car Wash</strong>
              </div>
              <div className="receipt-row total">
                <span>Total Amount Paid:</span>
                <strong>KSh {totalAmount}</strong>
              </div>
            </div>

            <button 
              onClick={() => onPaymentSuccess(transactionId, phoneNumber)} 
              className="book-btn"
              style={{ backgroundColor: 'var(--leaf-green)', borderColor: '#3b6257', boxShadow: '0 8px 20px -8px var(--leaf-green)' }}
            >
              <i className="fas fa-circle-check" style={{ marginRight: '0.5rem' }}></i> Confirm & Close
            </button>
          </div>
        )}

      </div>
    </div>
  )
}
