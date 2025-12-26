'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { useAuth } from '@/context/AuthContext'
import Link from 'next/link'
import Image from 'next/image'
import { getAllUserProgress } from '@/lib/progress'
import { initializeData } from '@/lib/initData'
import { hasPurchasedCourse } from '@/lib/purchase'
import coursesData from '@/data/courses.json'

interface Course {
  id: string
  title: string
  description: string
  image: string
  videos: any[]
  price?: number
  originalPrice?: number
  currency?: string
}

export default function CoursesPage() {
  const { user, isAuthenticated } = useAuth()
  const router = useRouter()
  const [courses, setCourses] = useState<Course[]>([])
  const [progress, setProgress] = useState<any>({})

  useEffect(() => {
    // Initialize data and load courses from localStorage or default data
    if (typeof window !== 'undefined') {
      initializeData()
      const storedCourses = localStorage.getItem('courses')
      if (storedCourses) {
        setCourses(JSON.parse(storedCourses))
      } else {
        setCourses(coursesData as Course[])
        localStorage.setItem('courses', JSON.stringify(coursesData))
      }

      // Load progress if user is logged in
      if (user) {
        const userProgress = getAllUserProgress(user.id)
        const progressMap: any = {}
        userProgress.forEach((p) => {
          progressMap[p.courseId] = p
        })
        setProgress(progressMap)
      }
    }
  }, [user])

  const getCourseProgress = (courseId: string) => {
    if (!user) return 0
    const courseProgress = progress[courseId]
    if (!courseProgress) return 0
    const course = courses.find((c) => c.id === courseId)
    if (!course) return 0
    return (courseProgress.completedVideos.length / course.videos.length) * 100
  }

  const isCourseLocked = (courseId: string) => {
    if (!isAuthenticated) return true
    if (!user) return true
    return !hasPurchasedCourse(user.id, courseId)
  }

  return (
    <div className="min-h-screen py-12 px-4">
      <div className="container mx-auto max-w-7xl">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold mb-4 bg-gradient-to-r from-blue-400 via-purple-400 to-cyan-400 bg-clip-text text-transparent">
            Available Courses
          </h1>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Explore our comprehensive CanSat training courses. {!isAuthenticated && 'Login to unlock all courses.'}
          </p>
        </div>

        {/* Courses Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {courses.map((course) => {
            const courseProgress = getCourseProgress(course.id)
            const locked = isCourseLocked(course.id)
            const isCompleted = progress[course.id]?.completed || false
            const isPurchased = user ? hasPurchasedCourse(user.id, course.id) : false

            const formatPrice = (amount: number) => {
              return new Intl.NumberFormat('en-US', {
                style: 'currency',
                currency: course.currency || 'USD',
              }).format(amount)
            }

            return (
              <div
                key={course.id}
                className={`card bg-base-200/80 backdrop-blur-sm border border-base-300 overflow-hidden transition-all hover:shadow-2xl ${
                  locked ? 'opacity-75' : ''
                }`}
              >
                <figure className="relative h-48">
                  <Image
                    src={course.image}
                    alt={course.title}
                    fill
                    className="object-cover"
                  />
                  {locked && !isAuthenticated && (
                    <div className="absolute inset-0 bg-black/60 flex items-center justify-center">
                      <div className="badge badge-lg badge-warning">
                        🔒 Login Required
                      </div>
                    </div>
                  )}
                  {locked && isAuthenticated && !isPurchased && (
                    <div className="absolute inset-0 bg-black/60 flex items-center justify-center">
                      <div className="badge badge-lg badge-error">
                        💳 Purchase Required
                      </div>
                    </div>
                  )}
                  {isCompleted && !locked && (
                    <div className="absolute top-4 right-4">
                      <div className="badge badge-success badge-lg">
                        ✓ Completed
                      </div>
                    </div>
                  )}
                  {isPurchased && !isCompleted && (
                    <div className="absolute top-4 right-4">
                      <div className="badge badge-info badge-lg">
                        ✓ Purchased
                      </div>
                    </div>
                  )}
                </figure>
                <div className="card-body">
                  <h2 className="card-title text-2xl">{course.title}</h2>
                  <p className="text-gray-400 line-clamp-2">{course.description}</p>
                  <div className="flex items-center gap-2 text-sm text-gray-500">
                    <span>📹 {course.videos.length} Videos</span>
                  </div>

                  {/* Pricing */}
                  {course.price && (
                    <div className="mt-2">
                      {course.originalPrice && course.originalPrice > course.price && (
                        <div className="flex items-center gap-2 mb-1">
                          <span className="text-sm line-through text-gray-500">
                            {formatPrice(course.originalPrice)}
                          </span>
                          <span className="badge badge-error badge-sm">
                            {Math.round(((course.originalPrice - course.price) / course.originalPrice) * 100)}% OFF
                          </span>
                        </div>
                      )}
                      <div className="text-2xl font-bold text-primary">
                        {formatPrice(course.price)}
                      </div>
                    </div>
                  )}

                  {/* Progress Bar */}
                  {!locked && (
                    <div className="mt-2">
                      <div className="flex justify-between text-xs mb-1">
                        <span>Progress</span>
                        <span>{Math.round(courseProgress)}%</span>
                      </div>
                      <progress
                        className="progress progress-primary w-full"
                        value={courseProgress}
                        max="100"
                      ></progress>
                    </div>
                  )}

                  <div className="card-actions justify-end mt-4">
                    {!isAuthenticated ? (
                      <button
                        className="btn btn-primary w-full"
                        onClick={() => router.push('/login')}
                      >
                        Login to Purchase
                      </button>
                    ) : locked && !isPurchased ? (
                      <Link
                        href={`/courses/${course.id}`}
                        className="btn btn-primary w-full"
                      >
                        💳 Buy Now
                      </Link>
                    ) : (
                      <Link
                        href={`/courses/${course.id}`}
                        className="btn btn-primary w-full"
                      >
                        {isCompleted ? 'View Course' : 'Start Learning'}
                      </Link>
                    )}
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}

