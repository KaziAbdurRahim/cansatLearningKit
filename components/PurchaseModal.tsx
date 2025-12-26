'use client'

import { useState } from 'react'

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
  const [paymentMethod, setPaymentMethod] = useState<'card' | 'paypal' | 'crypto'>('card')
  const [cardNumber, setCardNumber] = useState('')
  const [cardName, setCardName] = useState('')
  const [expiry, setExpiry] = useState('')
  const [cvv, setCvv] = useState('')
  const [processing, setProcessing] = useState(false)

  if (!isOpen) return null

  const handlePurchase = async () => {
    setProcessing(true)
    
    // Simulate payment processing
    await new Promise((resolve) => setTimeout(resolve, 2000))
    
    // Dummy payment success
    setProcessing(false)
    onPurchase()
    onClose()
  }

  const formatPrice = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: currency,
    }).format(amount)
  }

  const discount = originalPrice ? originalPrice - price : 0
  const discountPercent = originalPrice ? Math.round((discount / originalPrice) * 100) : 0

  return (
    <div className={`modal ${isOpen ? 'modal-open' : ''}`} role="dialog">
      <div className="modal-box max-w-2xl w-full">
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
          <div className="flex gap-2 mb-4">
            <button
              className={`btn flex-1 ${paymentMethod === 'card' ? 'btn-primary' : 'btn-outline'}`}
              onClick={() => setPaymentMethod('card')}
            >
              💳 Credit Card
            </button>
            <button
              className={`btn flex-1 ${paymentMethod === 'paypal' ? 'btn-primary' : 'btn-outline'}`}
              onClick={() => setPaymentMethod('paypal')}
            >
              🅿️ PayPal
            </button>
            <button
              className={`btn flex-1 ${paymentMethod === 'crypto' ? 'btn-primary' : 'btn-outline'}`}
              onClick={() => setPaymentMethod('crypto')}
            >
              ₿ Crypto
            </button>
          </div>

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
            <div className="alert alert-info">
              <span>You will be redirected to PayPal to complete the payment.</span>
            </div>
          )}

          {paymentMethod === 'crypto' && (
            <div className="alert alert-info">
              <span>Cryptocurrency payment will be processed via secure blockchain transaction.</span>
            </div>
          )}
        </div>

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
            disabled={processing || (paymentMethod === 'card' && (!cardNumber || !cardName || !expiry || !cvv))}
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
      </div>
      <div className="modal-backdrop" onClick={onClose}></div>
    </div>
  )
}

