'use client'

import { useState, useEffect } from 'react'

interface PurchaseModalProps {
  isOpen: boolean
  onClose: () => void
  onPurchase: () => void
  courseTitle: string
  price: number
  originalPrice?: number
  currency: string
}

export default function PurchaseModal({
  isOpen,
  onClose,
  onPurchase,
  courseTitle,
  price,
  originalPrice,
  currency,
}: PurchaseModalProps) {
  const [paymentMethod, setPaymentMethod] = useState<'bkash' | 'mobile' | 'card' | 'paypal' | 'crypto'>('bkash')
  const [cardNumber, setCardNumber] = useState('')
  const [cardName, setCardName] = useState('')
  const [expiry, setExpiry] = useState('')
  const [cvv, setCvv] = useState('')
  const [mobileNumber, setMobileNumber] = useState('')
  const [transactionId, setTransactionId] = useState('')
  const [processing, setProcessing] = useState(false)
  const [showSuccess, setShowSuccess] = useState(false)

  useEffect(() => {
    if (isOpen) {
      console.log('PurchaseModal opened', { courseTitle, price, currency })
    }
  }, [isOpen, courseTitle, price, currency])

  if (!isOpen) return null

  const generateTransactionId = () => {
    const timestamp = Date.now()
    const random = Math.random().toString(36).substring(2, 9).toUpperCase()
    if (paymentMethod === 'bkash') {
      return `BKASH-${timestamp}-${random}`
    } else if (paymentMethod === 'mobile') {
      return `MOBILE-${timestamp}-${random}`
    }
    return `TXN-${timestamp}-${random}`
  }

  const handlePurchase = async () => {
    if (paymentMethod === 'bkash' || paymentMethod === 'mobile') {
      if (!mobileNumber || mobileNumber.length < 10) {
        alert('Please enter a valid mobile number')
        return
      }
      if (!transactionId || transactionId.length < 5) {
        alert('Please enter the transaction ID')
        return
      }
    }

    setProcessing(true)
    
    // Simulate payment processing
    await new Promise((resolve) => setTimeout(resolve, 2000))
    
    // Generate transaction ID if not provided
    const finalTransactionId = transactionId || generateTransactionId()
    
    // Dummy payment success
    setProcessing(false)
    setShowSuccess(true)
    
    // Show success message with transaction ID
    setTimeout(() => {
      onPurchase()
      onClose()
      setShowSuccess(false)
      setTransactionId('')
      setMobileNumber('')
    }, 2000)
  }

  const formatPrice = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: currency,
    }).format(amount)
  }

  const discount = originalPrice ? originalPrice - price : 0
  const discountPercent = originalPrice ? Math.round((discount / originalPrice) * 100) : 0

  if (!isOpen) return null

  return (
    <div className="modal modal-open" role="dialog" style={{ zIndex: 9999 }}>
      <div className="modal-box max-w-2xl w-full max-h-[90vh] overflow-y-auto" style={{ zIndex: 10000 }}>
        <h3 className="text-3xl font-bold mb-4">Purchase Course</h3>
        
        <div className="card bg-base-200 border border-base-300 mb-6">
          <div className="card-body">
            <h4 className="text-xl font-semibold mb-2">{courseTitle}</h4>
            <div className="flex items-center gap-4">
              {originalPrice && originalPrice > price && (
                <div className="flex items-center gap-2">
                  <span className="text-2xl line-through text-gray-500">
                    {formatPrice(originalPrice)}
                  </span>
                  <span className="badge badge-error">{discountPercent}% OFF</span>
                </div>
              )}
              <span className="text-3xl font-bold text-primary">
                {formatPrice(price)}
              </span>
            </div>
          </div>
        </div>

        <div className="mb-6">
          <h4 className="text-lg font-semibold mb-3">Payment Method</h4>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-2 mb-4">
            <button
              className={`btn ${paymentMethod === 'bkash' ? 'btn-primary' : 'btn-outline'}`}
              onClick={() => setPaymentMethod('bkash')}
            >
              📱 Bkash
            </button>
            <button
              className={`btn ${paymentMethod === 'mobile' ? 'btn-primary' : 'btn-outline'}`}
              onClick={() => setPaymentMethod('mobile')}
            >
              📞 Mobile
            </button>
            <button
              className={`btn ${paymentMethod === 'card' ? 'btn-primary' : 'btn-outline'}`}
              onClick={() => setPaymentMethod('card')}
            >
              💳 Card
            </button>
            <button
              className={`btn ${paymentMethod === 'paypal' ? 'btn-primary' : 'btn-outline'}`}
              onClick={() => setPaymentMethod('paypal')}
            >
              🅿️ PayPal
            </button>
            <button
              className={`btn ${paymentMethod === 'crypto' ? 'btn-primary' : 'btn-outline'}`}
              onClick={() => setPaymentMethod('crypto')}
            >
              ₿ Crypto
            </button>
          </div>

          {paymentMethod === 'bkash' && (
            <div className="space-y-4">
              <div className="alert alert-info">
                <div>
                  <h3 className="font-bold">Payment Amount</h3>
                  <div className="text-2xl font-bold text-primary mt-2">
                    {formatPrice(price)}
                  </div>
                </div>
              </div>
              <div className="form-control">
                <label className="label">
                  <span className="label-text">Bkash Mobile Number</span>
                </label>
                <input
                  type="tel"
                  placeholder="01XXXXXXXXX"
                  className="input input-bordered w-full"
                  value={mobileNumber}
                  onChange={(e) => setMobileNumber(e.target.value.replace(/\D/g, '').slice(0, 11))}
                  maxLength={11}
                />
                <label className="label">
                  <span className="label-text-alt">Enter your Bkash registered mobile number</span>
                </label>
              </div>
              <div className="form-control">
                <label className="label">
                  <span className="label-text">Transaction ID (TrxID)</span>
                </label>
                <input
                  type="text"
                  placeholder="Enter transaction ID from Bkash"
                  className="input input-bordered w-full"
                  value={transactionId}
                  onChange={(e) => setTransactionId(e.target.value.toUpperCase())}
                />
                <label className="label">
                  <span className="label-text-alt">Enter the transaction ID you received after payment</span>
                </label>
              </div>
              <div className="alert alert-warning">
                <span>💡 Send {formatPrice(price)} to Bkash Merchant Number: 017XXXXXXXX</span>
              </div>
            </div>
          )}

          {paymentMethod === 'mobile' && (
            <div className="space-y-4">
              <div className="alert alert-info">
                <div>
                  <h3 className="font-bold">Payment Amount</h3>
                  <div className="text-2xl font-bold text-primary mt-2">
                    {formatPrice(price)}
                  </div>
                </div>
              </div>
              <div className="form-control">
                <label className="label">
                  <span className="label-text">Mobile Number</span>
                </label>
                <input
                  type="tel"
                  placeholder="01XXXXXXXXX"
                  className="input input-bordered w-full"
                  value={mobileNumber}
                  onChange={(e) => setMobileNumber(e.target.value.replace(/\D/g, '').slice(0, 11))}
                  maxLength={11}
                />
                <label className="label">
                  <span className="label-text-alt">Enter your mobile number</span>
                </label>
              </div>
              <div className="form-control">
                <label className="label">
                  <span className="label-text">Transaction ID</span>
                </label>
                <input
                  type="text"
                  placeholder="Enter transaction ID"
                  className="input input-bordered w-full"
                  value={transactionId}
                  onChange={(e) => setTransactionId(e.target.value.toUpperCase())}
                />
                <label className="label">
                  <span className="label-text-alt">Enter the transaction ID you received after payment</span>
                </label>
              </div>
              <div className="alert alert-warning">
                <span>💡 Send {formatPrice(price)} via your mobile banking app</span>
              </div>
            </div>
          )}

          {paymentMethod === 'card' && (
            <div className="space-y-4">
              <div className="form-control">
                <label className="label">
                  <span className="label-text">Card Number</span>
                </label>
                <input
                  type="text"
                  placeholder="1234 5678 9012 3456"
                  className="input input-bordered w-full"
                  value={cardNumber}
                  onChange={(e) => setCardNumber(e.target.value.replace(/\D/g, '').slice(0, 16).replace(/(.{4})/g, '$1 ').trim())}
                  maxLength={19}
                />
              </div>
              <div className="form-control">
                <label className="label">
                  <span className="label-text">Cardholder Name</span>
                </label>
                <input
                  type="text"
                  placeholder="John Doe"
                  className="input input-bordered w-full"
                  value={cardName}
                  onChange={(e) => setCardName(e.target.value)}
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="form-control">
                  <label className="label">
                    <span className="label-text">Expiry Date</span>
                  </label>
                  <input
                    type="text"
                    placeholder="MM/YY"
                    className="input input-bordered w-full"
                    value={expiry}
                    onChange={(e) => {
                      let value = e.target.value.replace(/\D/g, '')
                      if (value.length >= 2) {
                        value = value.slice(0, 2) + '/' + value.slice(2, 4)
                      }
                      setExpiry(value.slice(0, 5))
                    }}
                    maxLength={5}
                  />
                </div>
                <div className="form-control">
                  <label className="label">
                    <span className="label-text">CVV</span>
                  </label>
                  <input
                    type="text"
                    placeholder="123"
                    className="input input-bordered w-full"
                    value={cvv}
                    onChange={(e) => setCvv(e.target.value.replace(/\D/g, '').slice(0, 4))}
                    maxLength={4}
                  />
                </div>
              </div>
            </div>
          )}

          {paymentMethod === 'paypal' && (
            <div className="space-y-4">
              <div className="alert alert-info">
                <div>
                  <h3 className="font-bold">Payment Amount</h3>
                  <div className="text-2xl font-bold text-primary mt-2">
                    {formatPrice(price)}
                  </div>
                </div>
              </div>
              <div className="alert alert-info">
                <span>You will be redirected to PayPal to complete the payment.</span>
              </div>
            </div>
          )}

          {paymentMethod === 'crypto' && (
            <div className="space-y-4">
              <div className="alert alert-info">
                <div>
                  <h3 className="font-bold">Payment Amount</h3>
                  <div className="text-2xl font-bold text-primary mt-2">
                    {formatPrice(price)}
                  </div>
                </div>
              </div>
              <div className="alert alert-info">
                <span>Cryptocurrency payment will be processed via secure blockchain transaction.</span>
              </div>
            </div>
          )}
        </div>

        {showSuccess ? (
          <div className="text-center py-8">
            <div className="text-6xl mb-4">✅</div>
            <h3 className="text-2xl font-bold mb-2 text-success">Payment Successful!</h3>
            <p className="text-gray-400 mb-4">Your course has been purchased successfully.</p>
            {transactionId && (
              <div className="alert alert-success">
                <div>
                  <span className="font-semibold">Transaction ID:</span>
                  <div className="text-lg font-mono mt-1">{transactionId}</div>
                </div>
              </div>
            )}
          </div>
        ) : (
          <>
            <div className="alert alert-warning mb-4">
              <span>⚠️ This is a demo payment. No real transaction will be processed.</span>
            </div>

            <div className="flex gap-4">
              <button className="btn btn-ghost flex-1" onClick={onClose} disabled={processing}>
                Cancel
              </button>
              <button
                className="btn btn-primary flex-1"
                onClick={handlePurchase}
                disabled={
                  processing ||
                  (paymentMethod === 'card' && (!cardNumber || !cardName || !expiry || !cvv)) ||
                  ((paymentMethod === 'bkash' || paymentMethod === 'mobile') && (!mobileNumber || !transactionId))
                }
              >
                {processing ? (
                  <>
                    <span className="loading loading-spinner"></span>
                    Processing...
                  </>
                ) : (
                  `Pay ${formatPrice(price)}`
                )}
              </button>
            </div>
          </>
        )}
      </div>
      <div 
        className="modal-backdrop" 
        onClick={() => {
          console.log('Modal backdrop clicked')
          onClose()
        }}
        style={{ zIndex: 9998 }}
      ></div>
    </div>
  )
}

