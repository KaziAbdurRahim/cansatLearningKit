import usersData from '@/data/users.json'

export interface Purchase {
  userId: string
  courseId: string
  amount: number
  currency: string
  purchaseDate: string
  transactionId: string
}

export function getUserPurchases(userId: string): string[] {
  if (typeof window !== 'undefined') {
    const users = JSON.parse(localStorage.getItem('users') || JSON.stringify(usersData))
    const user = users.find((u: any) => u.id === userId)
    return user?.purchasedCourses || []
  }
  return []
}

export function hasPurchasedCourse(userId: string, courseId: string): boolean {
  const purchases = getUserPurchases(userId)
  return purchases.includes(courseId)
}

export function purchaseCourse(userId: string, courseId: string, amount: number, currency: string): boolean {
  if (typeof window !== 'undefined') {
    const users = JSON.parse(localStorage.getItem('users') || JSON.stringify(usersData))
    const user = users.find((u: any) => u.id === userId)
    
    if (!user) return false
    
    if (!user.purchasedCourses) {
      user.purchasedCourses = []
    }
    
    if (!user.purchasedCourses.includes(courseId)) {
      user.purchasedCourses.push(courseId)
      localStorage.setItem('users', JSON.stringify(users))
      
      // Also store purchase transaction
      const purchases = JSON.parse(localStorage.getItem('purchases') || '[]')
      const purchase: Purchase = {
        userId,
        courseId,
        amount,
        currency,
        purchaseDate: new Date().toISOString(),
        transactionId: `TXN-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      }
      purchases.push(purchase)
      localStorage.setItem('purchases', JSON.stringify(purchases))
      
      return true
    }
  }
  return false
}

