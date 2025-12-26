// Initialize data in localStorage on first load
import coursesData from '@/data/courses.json'
import usersData from '@/data/users.json'
import progressData from '@/data/progress.json'

export function initializeData() {
  if (typeof window === 'undefined') return

  // Initialize or update courses with quiz data
  const storedCourses = localStorage.getItem('courses')
  if (!storedCourses) {
    localStorage.setItem('courses', JSON.stringify(coursesData))
  } else {
      // Update existing courses to include quiz and price data if missing
      try {
        const existingCourses = JSON.parse(storedCourses)
        const updatedCourses = existingCourses.map((existingCourse: any) => {
          const sourceCourse = coursesData.find((c: any) => c.id === existingCourse.id)
          if (sourceCourse) {
            const updated = { ...existingCourse }
            // Add quiz data if missing
            if (sourceCourse.quiz && !existingCourse.quiz) {
              updated.quiz = sourceCourse.quiz
            }
            // Add price data if missing
            if (sourceCourse.price !== undefined && existingCourse.price === undefined) {
              updated.price = sourceCourse.price
              updated.originalPrice = sourceCourse.originalPrice
              updated.currency = sourceCourse.currency
            }
            return updated
          }
          return existingCourse
        })
        localStorage.setItem('courses', JSON.stringify(updatedCourses))
      } catch (e) {
        // If parsing fails, reset with fresh data
        localStorage.setItem('courses', JSON.stringify(coursesData))
      }
  }

  // Initialize users
  if (!localStorage.getItem('users')) {
    localStorage.setItem('users', JSON.stringify(usersData))
  }

  // Initialize progress
  if (!localStorage.getItem('progress')) {
    localStorage.setItem('progress', JSON.stringify(progressData))
  }

  // Initialize OTPs (empty array)
  if (!localStorage.getItem('otps')) {
    localStorage.setItem('otps', '[]')
  }

  // Initialize purchases (empty array)
  if (!localStorage.getItem('purchases')) {
    localStorage.setItem('purchases', '[]')
  }
}

