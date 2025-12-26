'use client'

import { useEffect, useState } from 'react'
import { useParams, useRouter } from 'next/navigation'
import { useAuth } from '@/context/AuthContext'
import Image from 'next/image'
import { getUserProgress, markVideoComplete, isVideoUnlocked, markQuizComplete } from '@/lib/progress'
import { generateCertificate } from '@/lib/certificate'
import { initializeData } from '@/lib/initData'
import { hasPurchasedCourse, purchaseCourse } from '@/lib/purchase'
import QuizModal from '@/components/QuizModal'
import PurchaseModal from '@/components/PurchaseModal'
import coursesData from '@/data/courses.json'

interface Video {
  id: string
  title: string
  description: string
  url: string
  duration: string
}

interface Question {
  id: string
  question: string
  options: string[]
  correctAnswer: number
}

interface Course {
  id: string
  title: string
  description: string
  image: string
  videos: Video[]
  price?: number
  originalPrice?: number
  currency?: string
  quiz?: {
    questions: Question[]
  }
}

export default function CourseDetailPage() {
  const params = useParams()
  const router = useRouter()
  const { user, isAuthenticated } = useAuth()
  const [course, setCourse] = useState<Course | null>(null)
  const [currentVideoIndex, setCurrentVideoIndex] = useState(0)
  const [progress, setProgress] = useState<any>(null)
  const [videoWatched, setVideoWatched] = useState<Set<string>>(new Set())
  const [showQuiz, setShowQuiz] = useState(false)
  const [showPurchase, setShowPurchase] = useState(false)

  useEffect(() => {
    if (!isAuthenticated) {
      router.push('/login')
      return
    }

    // Initialize data and load course
    if (typeof window !== 'undefined') {
      initializeData()
      const courses = JSON.parse(localStorage.getItem('courses') || JSON.stringify(coursesData))
      const foundCourse = courses.find((c: Course) => c.id === params.id)
      
      // If course found but missing quiz, get it from source data
      if (foundCourse) {
        const sourceCourse = coursesData.find((c: any) => c.id === params.id)
        let needsUpdate = false
        
        if (sourceCourse) {
          if (!foundCourse.quiz && sourceCourse.quiz) {
            foundCourse.quiz = sourceCourse.quiz
            needsUpdate = true
          }
          
          if (foundCourse.price === undefined && sourceCourse.price !== undefined) {
            foundCourse.price = sourceCourse.price
            foundCourse.originalPrice = sourceCourse.originalPrice
            foundCourse.currency = sourceCourse.currency
            needsUpdate = true
          }
        }
        
        if (needsUpdate) {
          // Update localStorage
          const updatedCourses = courses.map((c: Course) => 
            c.id === params.id ? foundCourse : c
          )
          localStorage.setItem('courses', JSON.stringify(updatedCourses))
        }
        
        setCourse(foundCourse)
      } else {
        router.push('/courses')
      }

      // Load progress
      if (user) {
        const userProgress = getUserProgress(user.id, params.id as string)
        setProgress(userProgress)
        if (userProgress) {
          setVideoWatched(new Set(userProgress.completedVideos))
          // Set current video to first unwatched or last watched
          if (userProgress.lastWatchedVideo) {
            const lastIndex = foundCourse?.videos.findIndex(
              (v) => v.id === userProgress.lastWatchedVideo
            )
            if (lastIndex !== undefined && lastIndex !== -1) {
              setCurrentVideoIndex(lastIndex)
            }
          }
        }
      }
    }
  }, [params.id, user, isAuthenticated, router])

  const handleVideoComplete = (videoId: string) => {
    if (!user || !course) return

    // Mark video as complete
    const updatedProgress = markVideoComplete(user.id, course.id, videoId)
    setProgress(updatedProgress)
    setVideoWatched(new Set(updatedProgress.completedVideos))

    // Auto-advance to next video if available
    const currentIndex = course.videos.findIndex((v) => v.id === videoId)
    if (currentIndex < course.videos.length - 1) {
      const nextVideo = course.videos[currentIndex + 1]
      if (isVideoUnlocked(user.id, course.id, currentIndex + 1)) {
        setCurrentVideoIndex(currentIndex + 1)
      }
    }
  }

  const handleQuizComplete = (score: number, passed: boolean) => {
    if (!user || !course) return
    const updatedProgress = markQuizComplete(user.id, course.id, score, passed)
    setProgress(updatedProgress)
    setShowQuiz(false)
  }

  const handleStartQuiz = () => {
    // Check if course is purchased
    if (course?.price && !isPurchased) {
      alert('Please purchase this course to take the quiz.')
      setShowPurchase(true)
      return
    }
    
    // Get quiz from course or fallback to source data
    const quiz = course?.quiz || (coursesData as any[]).find((c: any) => c.id === course?.id)?.quiz
    
    if (quiz?.questions && quiz.questions.length > 0) {
      // Use setTimeout to ensure state updates properly
      setTimeout(() => {
        setShowQuiz(true)
      }, 100)
    } else {
      console.error('Quiz questions not available', { course, quiz })
    }
  }

  const handleDownloadCertificate = async () => {
    if (!user || !course) return
    
    // Check if course is purchased
    if (course.price && !isPurchased) {
      alert('Please purchase this course to download the certificate.')
      setShowPurchase(true)
      return
    }
    
    await generateCertificate(user.name, course.title)
  }

  if (!course || !user) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <span className="loading loading-spinner loading-lg"></span>
      </div>
    )
  }

  const currentVideo = course.videos[currentVideoIndex]
  const allVideosCompleted = progress?.completed || false
  const canAccessNext = currentVideoIndex < course.videos.length - 1 &&
    isVideoUnlocked(user.id, course.id, currentVideoIndex + 1)
  const isPurchased = user ? hasPurchasedCourse(user.id, course.id) : false
  const requiresPurchase = course.price && !isPurchased

  const handlePurchase = () => {
    if (!user || !course || !course.price) return
    const success = purchaseCourse(
      user.id,
      course.id,
      course.price,
      course.currency || 'USD'
    )
    if (success) {
      setShowPurchase(false)
      // Refresh page to update purchase status
      window.location.reload()
    }
  }

  return (
    <div className="min-h-screen py-8 px-4">
      <div className="container mx-auto max-w-7xl">
        {/* Course Header */}
        <div className="mb-8">
          <button
            onClick={() => router.push('/courses')}
            className="btn btn-ghost btn-sm mb-4"
          >
            ← Back to Courses
          </button>
          <div className="card bg-base-200/80 backdrop-blur-sm border border-base-300">
            <div className="card-body">
              <div className="flex flex-col md:flex-row gap-6">
                <div className="relative w-full md:w-64 h-48 rounded-lg overflow-hidden">
                  <Image
                    src={course.image}
                    alt={course.title}
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="flex-1">
                  <h1 className="text-4xl font-bold mb-2">{course.title}</h1>
                  <p className="text-gray-400 mb-4">{course.description}</p>
                  <div className="flex items-center gap-4 text-sm mb-4">
                    <span className="badge badge-primary">
                      {course.videos.length} Videos
                    </span>
                    {progress && (
                      <span className="badge badge-info">
                        {progress.completedVideos.length}/{course.videos.length} Completed
                      </span>
                    )}
                    {isPurchased && (
                      <span className="badge badge-success">
                        ✓ Purchased
                      </span>
                    )}
                  </div>
                  {requiresPurchase && (
                    <div className="mb-4">
                      {course.originalPrice && course.originalPrice > (course.price || 0) && (
                        <div className="flex items-center gap-2 mb-2">
                          <span className="text-lg line-through text-gray-500">
                            {new Intl.NumberFormat('en-US', {
                              style: 'currency',
                              currency: course.currency || 'USD',
                            }).format(course.originalPrice)}
                          </span>
                          <span className="badge badge-error">
                            {Math.round(((course.originalPrice - (course.price || 0)) / course.originalPrice) * 100)}% OFF
                          </span>
                        </div>
                      )}
                      <div className="flex items-center gap-4">
                        <span className="text-3xl font-bold text-primary">
                          {new Intl.NumberFormat('en-US', {
                            style: 'currency',
                            currency: course.currency || 'USD',
                          }).format(course.price || 0)}
                        </span>
                        <button
                          onClick={() => {
                            console.log('Purchase button clicked', { showPurchase, coursePrice: course.price })
                            setShowPurchase(true)
                          }}
                          className="btn btn-primary"
                        >
                          💳 Purchase Course
                        </button>
                      </div>
                    </div>
                  )}
                  {allVideosCompleted && !progress?.quizPassed && (course.quiz || (coursesData as any[]).find((c: any) => c.id === course.id)?.quiz) && (
                    <div className="mt-4 space-y-2">
                      {!isPurchased && course.price ? (
                        <div className="alert alert-error">
                          <span>⚠️ You must purchase this course to take the quiz and get a certificate.</span>
                        </div>
                      ) : !progress?.quizCompleted ? (
                        <button
                          onClick={handleStartQuiz}
                          className="btn btn-warning w-full"
                        >
                          📝 Take Quiz (Required for Certificate)
                        </button>
                      ) : (
                        <div className="space-y-2">
                          <div className="alert alert-warning">
                            <span>Quiz not passed. Score: {progress?.quizScore?.toFixed(1)}%</span>
                          </div>
                          <button
                            onClick={handleStartQuiz}
                            className="btn btn-warning w-full"
                          >
                            🔄 Retake Quiz
                          </button>
                        </div>
                      )}
                    </div>
                  )}
                  {allVideosCompleted && progress?.quizPassed && (
                    <>
                      {!isPurchased && course.price ? (
                        <div className="alert alert-error mt-4">
                          <span>⚠️ You must purchase this course to download the certificate.</span>
                        </div>
                      ) : (
                        <button
                          onClick={handleDownloadCertificate}
                          className="btn btn-success mt-4"
                        >
                          🎓 Download Certificate
                        </button>
                      )}
                    </>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Video Player */}
          <div className="lg:col-span-2">
            {requiresPurchase ? (
              <div className="card bg-base-200/80 backdrop-blur-sm border border-base-300">
                <div className="card-body text-center py-12">
                  <div className="text-6xl mb-4">🔒</div>
                  <h2 className="text-3xl font-bold mb-4">Course Locked</h2>
                  <p className="text-gray-400 mb-6">
                    Purchase this course to access all videos and content.
                  </p>
                  {course.price && (
                    <div className="mb-6">
                      {course.originalPrice && course.originalPrice > course.price && (
                        <div className="flex items-center justify-center gap-2 mb-2">
                          <span className="text-xl line-through text-gray-500">
                            {new Intl.NumberFormat('en-US', {
                              style: 'currency',
                              currency: course.currency || 'USD',
                            }).format(course.originalPrice)}
                          </span>
                          <span className="badge badge-error">
                            {Math.round(((course.originalPrice - course.price) / course.originalPrice) * 100)}% OFF
                          </span>
                        </div>
                      )}
                      <div className="text-4xl font-bold text-primary mb-4">
                        {new Intl.NumberFormat('en-US', {
                          style: 'currency',
                          currency: course.currency || 'USD',
                        }).format(course.price)}
                      </div>
                    </div>
                  )}
                  <button
                    onClick={() => setShowPurchase(true)}
                    className="btn btn-primary btn-lg"
                  >
                    💳 Purchase Course
                  </button>
                </div>
              </div>
            ) : (
              <div className="card bg-base-200/80 backdrop-blur-sm border border-base-300">
                <div className="card-body">
                  <h2 className="text-2xl font-bold mb-4">{currentVideo.title}</h2>
                  <p className="text-gray-400 mb-4">{currentVideo.description}</p>
                  
                  <div className="aspect-video bg-black rounded-lg overflow-hidden mb-4">
                    <iframe
                      src={currentVideo.url}
                      className="w-full h-full"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                      title={currentVideo.title}
                      loading="lazy"
                    ></iframe>
                  </div>

                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-500">
                    Duration: {currentVideo.duration}
                  </span>
                  {videoWatched.has(currentVideo.id) ? (
                    <div className="badge badge-success">✓ Watched</div>
                  ) : (
                    <button
                      onClick={() => handleVideoComplete(currentVideo.id)}
                      className="btn btn-primary btn-sm"
                    >
                      Mark as Complete
                    </button>
                  )}
                </div>

                {/* Navigation */}
                <div className="flex gap-2 mt-4">
                  <button
                    className="btn btn-ghost flex-1"
                    onClick={() => setCurrentVideoIndex(Math.max(0, currentVideoIndex - 1))}
                    disabled={currentVideoIndex === 0}
                  >
                    ← Previous
                  </button>
                  <button
                    className="btn btn-primary flex-1"
                    onClick={() => setCurrentVideoIndex(Math.min(course.videos.length - 1, currentVideoIndex + 1))}
                    disabled={!canAccessNext && currentVideoIndex === course.videos.length - 1}
                  >
                    Next →
                  </button>
                </div>
              </div>
            </div>
            )}
          </div>

          {/* Video List */}
          <div className="lg:col-span-1">
            <div className="card bg-base-200/80 backdrop-blur-sm border border-base-300 sticky top-24">
              <div className="card-body">
                <h3 className="text-xl font-bold mb-4">Course Videos</h3>
                <div className="space-y-2 max-h-[600px] overflow-y-auto">
                  {course.videos.map((video, index) => {
                    const unlocked = isVideoUnlocked(user.id, course.id, index)
                    const watched = videoWatched.has(video.id)
                    const isCurrent = index === currentVideoIndex

                    return (
                      <button
                        key={video.id}
                        onClick={() => {
                          if (unlocked) {
                            setCurrentVideoIndex(index)
                          }
                        }}
                        className={`w-full text-left p-3 rounded-lg transition-all ${
                          isCurrent
                            ? 'bg-primary text-primary-content'
                            : unlocked
                            ? 'bg-base-300 hover:bg-base-300/80'
                            : 'bg-base-300/50 opacity-50 cursor-not-allowed'
                        }`}
                        disabled={!unlocked}
                      >
                        <div className="flex items-start gap-3">
                          <div className="flex-shrink-0 w-8 h-8 rounded-full bg-base-200 flex items-center justify-center text-sm font-bold">
                            {index + 1}
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-2 mb-1">
                              <span className="font-semibold truncate">{video.title}</span>
                              {watched && (
                                <span className="text-success">✓</span>
                              )}
                              {!unlocked && (
                                <span className="text-warning">🔒</span>
                              )}
                            </div>
                            <span className="text-xs opacity-70">{video.duration}</span>
                          </div>
                        </div>
                      </button>
                    )
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Purchase Modal */}
      {course.price && (
        <PurchaseModal
          isOpen={showPurchase}
          onClose={() => {
            console.log('Closing purchase modal')
            setShowPurchase(false)
          }}
          onPurchase={handlePurchase}
          courseTitle={course.title}
          price={course.price}
          originalPrice={course.originalPrice}
          currency={course.currency || 'USD'}
        />
      )}

      {/* Quiz Modal - Only show if course is purchased or free */}
      {(course.quiz || (coursesData as any[]).find((c: any) => c.id === course.id)?.quiz) && (!course.price || isPurchased) && (
        <QuizModal
          questions={(course.quiz || (coursesData as any[]).find((c: any) => c.id === course.id)?.quiz)?.questions || []}
          isOpen={showQuiz}
          onClose={() => setShowQuiz(false)}
          onComplete={handleQuizComplete}
        />
      )}
    </div>
  )
}

