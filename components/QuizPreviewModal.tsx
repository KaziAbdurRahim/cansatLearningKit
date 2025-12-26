'use client'

interface Question {
  id: string
  question: string
  options: string[]
  correctAnswer: number
}

interface QuizPreviewModalProps {
  questions: Question[]
  isOpen: boolean
  onClose: () => void
  onStartQuiz: () => void
}

export default function QuizPreviewModal({ questions, isOpen, onClose, onStartQuiz }: QuizPreviewModalProps) {
  if (!isOpen) return null

  return (
    <div className="modal modal-open">
      <div className="modal-box max-w-4xl w-full max-h-[90vh] overflow-y-auto">
        <h3 className="text-3xl font-bold mb-4">📝 Quiz Preview</h3>
        <p className="text-gray-400 mb-6">
          Review the quiz questions before starting. You'll have 30 minutes to complete {questions.length} questions. 
          You need at least 50% to pass.
        </p>

        <div className="space-y-6 mb-6">
          {questions.map((question, index) => (
            <div key={question.id} className="card bg-base-200 border border-base-300">
              <div className="card-body">
                <h4 className="text-lg font-semibold mb-3">
                  Question {index + 1}: {question.question}
                </h4>
                <div className="space-y-2">
                  {question.options.map((option, optIndex) => (
                    <div
                      key={optIndex}
                      className="p-3 rounded-lg bg-base-300/50 border border-base-300"
                    >
                      <span className="font-semibold text-primary">
                        {String.fromCharCode(65 + optIndex)}.
                      </span>{' '}
                      {option}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="flex gap-4">
          <button className="btn btn-ghost flex-1" onClick={onClose}>
            Cancel
          </button>
          <button className="btn btn-primary flex-1" onClick={onStartQuiz}>
            Start Quiz
          </button>
        </div>
      </div>
      <div className="modal-backdrop" onClick={onClose}></div>
    </div>
  )
}

