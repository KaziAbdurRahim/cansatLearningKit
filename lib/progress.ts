import progressData from '@/data/progress.json'

export interface VideoProgress {
  userId: string
  courseId: string
  completedVideos: string[]
  lastWatchedVideo: string | null
  completed: boolean
  quizCompleted: boolean
  quizPassed: boolean
  quizScore?: number
}

export function getUserProgress(userId: string, courseId: string): VideoProgress | null {
  if (typeof window !== 'undefined') {
    const progress = JSON.parse(localStorage.getItem('progress') || JSON.stringify(progressData))
    return progress.find(
      (p: VideoProgress) => p.userId === userId && p.courseId === courseId
    ) || null
  }
  return null
}

export function getAllUserProgress(userId: string): VideoProgress[] {
  if (typeof window !== 'undefined') {
    const progress = JSON.parse(localStorage.getItem('progress') || JSON.stringify(progressData))
    return progress.filter((p: VideoProgress) => p.userId === userId)
  }
  return []
}

export function markVideoComplete(userId: string, courseId: string, videoId: string) {
  if (typeof window !== 'undefined') {
    const progress = JSON.parse(localStorage.getItem('progress') || JSON.stringify(progressData))
    let userProgress = progress.find(
      (p: VideoProgress) => p.userId === userId && p.courseId === courseId
    )

    if (!userProgress) {
      userProgress = {
        userId,
        courseId,
        completedVideos: [],
        lastWatchedVideo: null,
        completed: false,
        quizCompleted: false,
        quizPassed: false,
      }
      progress.push(userProgress)
    }

    if (!userProgress.completedVideos.includes(videoId)) {
      userProgress.completedVideos.push(videoId)
    }
    userProgress.lastWatchedVideo = videoId

    // Check if all videos are completed
    const courses = JSON.parse(localStorage.getItem('courses') || '[]')
    const course = courses.find((c: any) => c.id === courseId)
    if (course && userProgress.completedVideos.length === course.videos.length) {
      userProgress.completed = true
    }

    localStorage.setItem('progress', JSON.stringify(progress))
    return userProgress
  }
}

export function isVideoUnlocked(userId: string, courseId: string, videoIndex: number): boolean {
  if (videoIndex === 0) return true // First video is always unlocked

  const progress = getUserProgress(userId, courseId)
  if (!progress) return false

  const courses = typeof window !== 'undefined' 
    ? JSON.parse(localStorage.getItem('courses') || '[]')
    : []
  const course = courses.find((c: any) => c.id === courseId)
  if (!course) return false

  // Previous video must be completed
  const previousVideo = course.videos[videoIndex - 1]
  return progress.completedVideos.includes(previousVideo.id)
}

export function markQuizComplete(
  userId: string,
  courseId: string,
  score: number,
  passed: boolean
) {
  if (typeof window !== 'undefined') {
    const progress = JSON.parse(localStorage.getItem('progress') || JSON.stringify(progressData))
    let userProgress = progress.find(
      (p: VideoProgress) => p.userId === userId && p.courseId === courseId
    )

    if (!userProgress) {
      userProgress = {
        userId,
        courseId,
        completedVideos: [],
        lastWatchedVideo: null,
        completed: false,
        quizCompleted: false,
        quizPassed: false,
      }
      progress.push(userProgress)
    }

    userProgress.quizCompleted = true
    userProgress.quizPassed = passed
    userProgress.quizScore = score

    localStorage.setItem('progress', JSON.stringify(progress))
    return userProgress
  }
}

