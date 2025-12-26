'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { useAuth } from '@/context/AuthContext'
import { generateOTP, storeOTP, verifyOTP, findUserByEmail, createUser, verifyUser, generateToken } from '@/lib/auth'
import Image from 'next/image'

export default function RegisterPage() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [step, setStep] = useState<'form' | 'otp'>('form')
  const [otp, setOtp] = useState('')
  const [generatedOtp, setGeneratedOtp] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const router = useRouter()
  const { login } = useAuth()

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setLoading(true)

    try {
      // Check if user already exists
      const existingUser = findUserByEmail(email)
      if (existingUser) {
        setError('User already exists. Please login instead.')
        setLoading(false)
        return
      }

      // Create user
      createUser(email, name, password)

      // Generate and store OTP
      const otpCode = generateOTP()
      storeOTP(email, otpCode)
      setGeneratedOtp(otpCode) // For demo purposes
      setStep('otp')

      // In a real app, this would be sent via email
      alert(`OTP sent to ${email}. For demo purposes, your OTP is: ${otpCode}`)
    } catch (err) {
      setError('Registration failed. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  const handleVerifyOTP = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setLoading(true)

    try {
      const isValid = verifyOTP(email, otp)
      if (!isValid) {
        setError('Invalid OTP. Please try again.')
        setLoading(false)
        return
      }

      // Verify user
      const user = verifyUser(email)
      if (!user) {
        setError('User verification failed.')
        setLoading(false)
        return
      }

      // Generate token and login
      const token = generateToken(user.id, user.email)
      login(email, token, { id: user.id, email: user.email, name: user.name })

      router.push('/courses')
    } catch (err) {
      setError('Verification failed. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="relative min-h-screen flex items-center justify-center px-4">
      {/* Background */}
      <div className="absolute inset-0 z-0">
        <Image
          src="https://images.unsplash.com/photo-1502134249126-9f3755a50d78?w=1920&h=1080&fit=crop"
          alt="Space background"
          fill
          className="object-cover opacity-20"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-space-darker/95 via-space-dark/90 to-space-darker/95"></div>
      </div>

      <div className="relative z-10 w-full max-w-md">
        <div className="card bg-base-200/80 backdrop-blur-md border border-base-300 shadow-2xl">
          <div className="card-body">
            <h2 className="card-title text-3xl mb-2 justify-center">
              🛰️ Register
            </h2>
            <p className="text-center text-gray-400 mb-6">
              Create your account to start learning
            </p>

            {error && (
              <div className="alert alert-error">
                <span>{error}</span>
              </div>
            )}

            {step === 'form' ? (
              <form onSubmit={handleRegister} className="space-y-4">
                <div className="form-control">
                  <label className="label">
                    <span className="label-text">Full Name</span>
                  </label>
                  <input
                    type="text"
                    placeholder="John Doe"
                    className="input input-bordered w-full"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                  />
                </div>
                <div className="form-control">
                  <label className="label">
                    <span className="label-text">Email</span>
                  </label>
                  <input
                    type="email"
                    placeholder="your@email.com"
                    className="input input-bordered w-full"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                </div>
                <div className="form-control">
                  <label className="label">
                    <span className="label-text">Password</span>
                  </label>
                  <input
                    type="password"
                    placeholder="••••••••"
                    className="input input-bordered w-full"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    minLength={6}
                  />
                </div>
                <button
                  type="submit"
                  className="btn btn-primary w-full"
                  disabled={loading}
                >
                  {loading ? 'Registering...' : 'Register & Send OTP'}
                </button>
              </form>
            ) : (
              <form onSubmit={handleVerifyOTP} className="space-y-4">
                <div className="alert alert-info">
                  <span>OTP sent to {email}</span>
                </div>
                <div className="form-control">
                  <label className="label">
                    <span className="label-text">Enter OTP</span>
                  </label>
                  <input
                    type="text"
                    placeholder="000000"
                    className="input input-bordered w-full text-center text-2xl tracking-widest"
                    value={otp}
                    onChange={(e) => setOtp(e.target.value.replace(/\D/g, '').slice(0, 6))}
                    maxLength={6}
                    required
                  />
                  <label className="label">
                    <span className="label-text-alt text-gray-500">
                      Demo OTP: {generatedOtp}
                    </span>
                  </label>
                </div>
                <div className="flex gap-2">
                  <button
                    type="button"
                    className="btn btn-ghost flex-1"
                    onClick={() => {
                      setStep('form')
                      setOtp('')
                      setError('')
                    }}
                  >
                    Back
                  </button>
                  <button
                    type="submit"
                    className="btn btn-primary flex-1"
                    disabled={loading || otp.length !== 6}
                  >
                    {loading ? 'Verifying...' : 'Verify & Complete'}
                  </button>
                </div>
              </form>
            )}

            <div className="divider">OR</div>
            <p className="text-center text-sm">
              Already have an account?{' '}
              <a href="/login" className="link link-primary">
                Login
              </a>
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

