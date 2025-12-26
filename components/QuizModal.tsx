'use client'

import { useState, useEffect } from 'react'

interface Question {
  id: string
  question: string
  options: string[]
  correctAnswer: number
}

interface QuizModalProps {
  questions: Question[]
  isOpen: boolean
  onClose: () => void
  onComplete: (score: number, passed: boolean) => void
}

export default function QuizModal({ questions, isOpen, onClose, onComplete }: QuizModalProps) {
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [answers, setAnswers] = useState<{ [key: string]: number }>({})
  const [showResults, setShowResults] = useState(false)
  const [score, setScore] = useState(0)
  const [timeRemaining, setTimeRemaining] = useState(30 * 60) // 30 minutes in seconds

  useEffect(() => {
    if (!isOpen) {
      // Reset quiz when modal closes
      setCurrentQuestion(0)
      setAnswers({})
      setShowResults(false)
      setScore(0)
      setTimeRemaining(30 * 60)
    } else {
      // Initialize quiz when modal opens
      setCurrentQuestion(0)
      setAnswers({})
      setShowResults(false)
      setScore(0)
      setTimeRemaining(30 * 60)
    }
  }, [isOpen])

  useEffect(() => {
    if (!isOpen || showResults) return

    const timer = setInterval(() => {
      setTimeRemaining((prev) => {
        if (prev <= 1) {
          // Auto-submit when time runs out
          let correctCount = 0
          questions.forEach((question) => {
            if (answers[question.id] === question.correctAnswer) {
              correctCount++
            }
          })
          const percentage = (correctCount / questions.length) * 100
          const passed = percentage >= 50
          setScore(percentage)
          setShowResults(true)
          return 0
        }
        return prev - 1
      })
    }, 1000)

    return () => clearInterval(timer)
  }, [isOpen, showResults, questions, answers])

  const handleAnswerSelect = (questionId: string, answerIndex: number) => {
    setAnswers((prev) => ({
      ...prev,
      [questionId]: answerIndex,
    }))
  }

  const handleNext = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1)
    }
  }

  const handlePrevious = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1)
    }
  }

  const handleSubmit = () => {
    let correctCount = 0
    questions.forEach((question) => {
      if (answers[question.id] === question.correctAnswer) {
        correctCount++
      }
    })

    const percentage = (correctCount / questions.length) * 100
    const passed = percentage >= 50

    setScore(percentage)
    setShowResults(true)
  }

  const handleClose = () => {
    if (showResults) {
      onComplete(score, score >= 50)
    }
    onClose()
  }

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`
  }

  if (!isOpen || !questions || questions.length === 0) return null

  const question = questions[currentQuestion]
  if (!question) return null

  const isAnswered = answers[question.id] !== undefined
  const allAnswered = questions.every((q) => answers[q.id] !== undefined)

  return (
    <div className={`modal ${isOpen ? 'modal-open' : ''}`} role="dialog">
      <div className="modal-box max-w-4xl w-full max-h-[90vh] overflow-y-auto">
        {!showResults ? (
          <>
            {/* Header */}
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-2xl font-bold">Course Quiz</h3>
              <div className="badge badge-primary badge-lg">
                ⏱️ {formatTime(timeRemaining)}
              </div>
            </div>

            {/* Progress */}
            <div className="mb-6">
              <div className="flex justify-between text-sm mb-2">
                <span>Question {currentQuestion + 1} of {questions.length}</span>
                <span>{Math.round(((currentQuestion + 1) / questions.length) * 100)}%</span>
              </div>
              <progress
                className="progress progress-primary w-full"
                value={currentQuestion + 1}
                max={questions.length}
              ></progress>
            </div>

            {/* Question */}
            <div className="card bg-base-200 border border-base-300 mb-6">
              <div className="card-body">
                <h4 className="text-xl font-semibold mb-4">
                  {currentQuestion + 1}. {question.question}
                </h4>
                <div className="space-y-3">
                  {question.options.map((option, index) => {
                    const isSelected = answers[question.id] === index
                    return (
                      <button
                        key={index}
                        onClick={() => handleAnswerSelect(question.id, index)}
                        className={`w-full text-left p-4 rounded-lg border-2 transition-all ${
                          isSelected
                            ? 'border-primary bg-primary/20'
                            : 'border-base-300 hover:border-primary/50'
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <div
                            className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                              isSelected
                                ? 'border-primary bg-primary'
                                : 'border-base-content/30'
                            }`}
                          >
                            {isSelected && (
                              <div className="w-2 h-2 rounded-full bg-white"></div>
                            )}
                          </div>
                          <span>{String.fromCharCode(65 + index)}. {option}</span>
                        </div>
                      </button>
                    )
                  })}
                </div>
              </div>
            </div>

            {/* Navigation */}
            <div className="flex justify-between">
              <button
                className="btn btn-ghost"
                onClick={handlePrevious}
                disabled={currentQuestion === 0}
              >
                ← Previous
              </button>
              <div className="flex gap-2">
                {questions.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentQuestion(index)}
                    className={`w-8 h-8 rounded ${
                      index === currentQuestion
                        ? 'bg-primary text-primary-content'
                        : answers[questions[index].id] !== undefined
                        ? 'bg-success/50'
                        : 'bg-base-300'
                    }`}
                  >
                    {index + 1}
                  </button>
                ))}
              </div>
              {currentQuestion === questions.length - 1 ? (
                <button
                  className="btn btn-primary"
                  onClick={handleSubmit}
                  disabled={!allAnswered}
                >
                  Submit Quiz
                </button>
              ) : (
                <button
                  className="btn btn-primary"
                  onClick={handleNext}
                  disabled={!isAnswered}
                >
                  Next →
                </button>
              )}
            </div>
          </>
        ) : (
          <>
            {/* Results */}
            <div className="text-center">
              <div className={`text-6xl mb-4 ${score >= 50 ? 'text-success' : 'text-error'}`}>
                {score >= 50 ? '🎉' : '😔'}
              </div>
              <h3 className="text-3xl font-bold mb-2">
                {score >= 50 ? 'Congratulations!' : 'Try Again'}
              </h3>
              <p className="text-xl mb-4">
                Your Score: <span className="font-bold">{score.toFixed(1)}%</span>
              </p>
              <p className="text-lg mb-6">
                Correct Answers: {Math.round((score / 100) * questions.length)} / {questions.length}
              </p>

              {score >= 50 ? (
                <div className="alert alert-success mb-6">
                  <span>You passed! You can now download your certificate.</span>
                </div>
              ) : (
                <div className="alert alert-error mb-6">
                  <span>You need at least 50% to pass. Please review the course and try again.</span>
                </div>
              )}

              {/* Answer Review */}
              <div className="text-left space-y-4 mb-6">
                <h4 className="text-xl font-bold">Answer Review:</h4>
                {questions.map((q, qIndex) => {
                  const userAnswer = answers[q.id]
                  const isCorrect = userAnswer === q.correctAnswer
                  return (
                    <div
                      key={q.id}
                      className={`card border-2 ${
                        isCorrect ? 'border-success' : 'border-error'
                      }`}
                    >
                      <div className="card-body">
                        <div className="flex items-start gap-2 mb-2">
                          <span className="font-bold">{qIndex + 1}.</span>
                          <span>{q.question}</span>
                        </div>
                        <div className="space-y-1 ml-6">
                          {q.options.map((option, optIndex) => {
                            const isUserAnswer = userAnswer === optIndex
                            const isCorrectAnswer = optIndex === q.correctAnswer
                            return (
                              <div
                                key={optIndex}
                                className={`p-2 rounded ${
                                  isCorrectAnswer
                                    ? 'bg-success/20 border border-success'
                                    : isUserAnswer && !isCorrect
                                    ? 'bg-error/20 border border-error'
                                    : ''
                                }`}
                              >
                                <span className="font-semibold">
                                  {String.fromCharCode(65 + optIndex)}.
                                </span>{' '}
                                {option}
                                {isCorrectAnswer && (
                                  <span className="ml-2 text-success">✓ Correct</span>
                                )}
                                {isUserAnswer && !isCorrect && (
                                  <span className="ml-2 text-error">✗ Your Answer</span>
                                )}
                              </div>
                            )
                          })}
                        </div>
                      </div>
                    </div>
                  )
                })}
              </div>

              <button className="btn btn-primary w-full" onClick={handleClose}>
                {score >= 50 ? 'Close & Download Certificate' : 'Close & Review Course'}
              </button>
            </div>
          </>
        )}
      </div>
      <div 
        className="modal-backdrop" 
        onClick={showResults ? handleClose : onClose}
      ></div>
    </div>
  )
}

