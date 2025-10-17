import { useState } from 'react'

function QuestionCard({ question, onAnswer, questionNumber, hasAnswered }) {
    const [selectedAnswer, setSelectedAnswer] = useState(null)

    const handleSelectAnswer = (option) => {
        if (selectedAnswer) return // Ya respondió

        setSelectedAnswer(option)
        onAnswer(option)
    }

    const getOptionStyle = (option) => {
        if (!selectedAnswer) {
            return 'bg-white hover:bg-blue-50 border-gray-300 hover:border-blue-400'
        }

        if (option === question.answer) {
            return 'bg-green-100 border-green-500'
        }

        if (option === selectedAnswer && option !== question.answer) {
            return 'bg-red-100 border-red-500'
        }

        return 'bg-gray-100 border-gray-300'
    }

    const getOptionIcon = (option) => {
        if (!selectedAnswer) return null

        if (option === question.answer) {
            return <span className="text-green-600 text-2xl">✓</span>
        }

        if (option === selectedAnswer && option !== question.answer) {
            return <span className="text-red-600 text-2xl">✗</span>
        }

        return null
    }

    return (
        <div className="space-y-6">
            <div className="mb-8">
                <h3 className="text-2xl md:text-3xl font-bold text-gray-800 leading-tight">
                    {question.question}
                </h3>
            </div>

            <div className="space-y-4">
                {question.options.map((option, index) => (
                    <button
                        key={index}
                        onClick={() => handleSelectAnswer(option)}
                        disabled={selectedAnswer !== null}
                        className={`w-full text-left p-5 rounded-xl border-2 transition-all duration-200 transform ${getOptionStyle(option)
                            } ${selectedAnswer
                                ? 'cursor-default'
                                : 'hover:scale-[1.02] cursor-pointer'
                            } ${selectedAnswer === option ? 'ring-4 ring-opacity-50' : ''
                            }`}
                    >
                        <div className="flex items-center justify-between">
                            <div className="flex items-center gap-4 flex-1">
                                <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm ${selectedAnswer
                                        ? option === question.answer
                                            ? 'bg-green-200 text-green-700'
                                            : option === selectedAnswer
                                                ? 'bg-red-200 text-red-700'
                                                : 'bg-gray-200 text-gray-500'
                                        : 'bg-blue-100 text-blue-700'
                                    }`}>
                                    {String.fromCharCode(65 + index)}
                                </div>
                                <span className="text-lg font-medium text-gray-800">
                                    {option}
                                </span>
                            </div>
                            {getOptionIcon(option)}
                        </div>
                    </button>
                ))}
            </div>

            {selectedAnswer && (
                <div className={`mt-6 p-4 rounded-xl ${selectedAnswer === question.answer
                        ? 'bg-green-50 border-2 border-green-300'
                        : 'bg-red-50 border-2 border-red-300'
                    }`}>
                    <p className={`text-lg font-semibold ${selectedAnswer === question.answer
                            ? 'text-green-800'
                            : 'text-red-800'
                        }`}>
                        {selectedAnswer === question.answer
                            ? '¡Correcto! 🎉'
                            : 'Incorrecto 😔'}
                    </p>
                    {selectedAnswer !== question.answer && (
                        <p className="text-gray-700 mt-2">
                            La respuesta correcta es: <strong>{question.answer}</strong>
                        </p>
                    )}
                </div>
            )}
        </div>
    )
}

export default QuestionCard

