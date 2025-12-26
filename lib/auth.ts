import usersData from '@/data/users.json'
import otpsData from '@/data/otps.json'

// In a real app, these would be API calls
// For frontend-only, we'll use localStorage and simulate the behavior

export function generateOTP(): string {
  return Math.floor(100000 + Math.random() * 900000).toString()
}

export function storeOTP(email: string, otp: string) {
  if (typeof window !== 'undefined') {
    const otps = JSON.parse(localStorage.getItem('otps') || '[]')
    const newOtp = {
      email,
      otp,
      expiresAt: Date.now() + 10 * 60 * 1000, // 10 minutes
    }
    otps.push(newOtp)
    localStorage.setItem('otps', JSON.stringify(otps))
    return newOtp
  }
}

export function verifyOTP(email: string, otp: string): boolean {
  if (typeof window !== 'undefined') {
    const otps = JSON.parse(localStorage.getItem('otps') || '[]')
    const otpEntry = otps.find(
      (o: any) => o.email === email && o.otp === otp && o.expiresAt > Date.now()
    )
    
    if (otpEntry) {
      // Remove used OTP
      const updatedOtps = otps.filter((o: any) => o !== otpEntry)
      localStorage.setItem('otps', JSON.stringify(updatedOtps))
      return true
    }
  }
  return false
}

export function findUserByEmail(email: string) {
  const users = typeof window !== 'undefined' 
    ? JSON.parse(localStorage.getItem('users') || JSON.stringify(usersData))
    : usersData
  return users.find((u: any) => u.email === email)
}

export function createUser(email: string, name: string, password: string) {
  if (typeof window !== 'undefined') {
    const users = JSON.parse(localStorage.getItem('users') || JSON.stringify(usersData))
    const newUser = {
      id: String(users.length + 1),
      email,
      name,
      password, // In real app, this would be hashed
      verified: false,
      createdAt: new Date().toISOString(),
    }
    users.push(newUser)
    localStorage.setItem('users', JSON.stringify(users))
    return newUser
  }
}

export function verifyUser(email: string) {
  if (typeof window !== 'undefined') {
    const users = JSON.parse(localStorage.getItem('users') || JSON.stringify(usersData))
    const user = users.find((u: any) => u.email === email)
    if (user) {
      user.verified = true
      localStorage.setItem('users', JSON.stringify(users))
      return user
    }
  }
}

export function generateToken(userId: string, email: string): string {
  // Simple token generation (in production, use proper JWT)
  const payload = {
    userId,
    email,
    exp: Date.now() + 7 * 24 * 60 * 60 * 1000, // 7 days
  }
  return btoa(JSON.stringify(payload))
}

