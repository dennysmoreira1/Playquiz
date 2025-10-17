import { useState, useEffect } from 'react'
import QuestionCard from './QuestionCard'

function Quiz({ type, onRestart }) {
    const [questions, setQuestions] = useState([])
    const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0)
    const [answers, setAnswers] = useState([])
    const [showResults, setShowResults] = useState(false)
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        loadQuestions()
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [type])

    const loadQuestions = async () => {
        try {
            const response = await fetch('/questions.json')
            const allQuestions = await response.json()

            // Filtrar por tipo y seleccionar 10 aleatorias
            const filteredQuestions = allQuestions.filter(q => q.type === type)
            const shuffled = [...filteredQuestions].sort(() => Math.random() - 0.5)
            const selected = shuffled.slice(0, 10)

            setQuestions(selected)
            setLoading(false)
        } catch (error) {
            console.error('Error cargando preguntas:', error)
            setLoading(false)
        }
    }

    const handleAnswer = (selectedAnswer) => {
        const currentQuestion = questions[currentQuestionIndex]
        const isCorrect = selectedAnswer === currentQuestion.answer

        setAnswers([...answers, {
            questionId: currentQuestion.id,
            selectedAnswer,
            isCorrect,
            correctAnswer: currentQuestion.answer
        }])

        // Pequeño delay antes de avanzar
        setTimeout(() => {
            if (currentQuestionIndex < questions.length - 1) {
                setCurrentQuestionIndex(currentQuestionIndex + 1)
            } else {
                setShowResults(true)
            }
        }, 1000)
    }

    const calculateScore = () => {
        return answers.filter(a => a.isCorrect).length
    }

    if (loading) {
        return (
            <div className="bg-white rounded-2xl shadow-xl p-12 text-center">
                <div className="animate-spin rounded-full h-16 w-16 border-b-4 border-blue-500 mx-auto mb-4"></div>
                <p className="text-gray-600 text-lg">Cargando preguntas...</p>
            </div>
        )
    }

    if (showResults) {
        const score = calculateScore()
        const percentage = (score / questions.length) * 100

        return (
            <div className="bg-white rounded-2xl shadow-xl p-8 md:p-12">
                <div className="text-center mb-8">
                    <div className="text-6xl mb-4">
                        {percentage >= 80 ? '🎉' : percentage >= 60 ? '👍' : '📚'}
                    </div>
                    <h2 className="text-3xl font-bold text-gray-800 mb-4">
                        ¡Quiz Completado!
                    </h2>
                    <div className="text-6xl font-bold mb-4">
                        <span className={percentage >= 60 ? 'text-green-500' : 'text-orange-500'}>
                            {score}
                        </span>
                        <span className="text-gray-400 text-4xl"> / {questions.length}</span>
                    </div>
                    <p className="text-xl text-gray-600">
                        {percentage >= 80 && '¡Excelente trabajo! Dominas el tema.'}
                        {percentage >= 60 && percentage < 80 && '¡Bien hecho! Vas por buen camino.'}
                        {percentage < 60 && 'Sigue practicando, ¡puedes mejorar!'}
                    </p>
                </div>

                <div className="space-y-4 mb-8">
                    {questions.map((question, index) => {
                        const answer = answers[index]
                        return (
                            <div
                                key={question.id}
                                className={`p-4 rounded-lg border-2 ${answer.isCorrect
                                    ? 'bg-green-50 border-green-300'
                                    : 'bg-red-50 border-red-300'
                                    }`}
                            >
                                <div className="flex items-start gap-3">
                                    <span className="text-2xl">
                                        {answer.isCorrect ? '✅' : '❌'}
                                    </span>
                                    <div className="flex-1">
                                        <p className="font-medium text-gray-800 mb-2">
                                            {question.question}
                                        </p>
                                        <div className="text-sm space-y-1">
                                            <p className="text-gray-600">
                                                <span className="font-semibold">Tu respuesta:</span> {answer.selectedAnswer}
                                            </p>
                                            {!answer.isCorrect && (
                                                <p className="text-green-700">
                                                    <span className="font-semibold">Respuesta correcta:</span> {answer.correctAnswer}
                                                </p>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        )
                    })}
                </div>

                <div className="flex flex-col sm:flex-row gap-4">
                    <button
                        onClick={() => {
                            setCurrentQuestionIndex(0)
                            setAnswers([])
                            setShowResults(false)
                            loadQuestions()
                        }}
                        className="flex-1 bg-blue-500 hover:bg-blue-600 text-white font-semibold py-4 px-6 rounded-xl transition-colors duration-200 shadow-lg hover:shadow-xl"
                    >
                        Intentar de nuevo
                    </button>
                    <button
                        onClick={onRestart}
                        className="flex-1 bg-gray-500 hover:bg-gray-600 text-white font-semibold py-4 px-6 rounded-xl transition-colors duration-200 shadow-lg hover:shadow-xl"
                    >
                        Cambiar categoría
                    </button>
                </div>
            </div>
        )
    }

    const currentQuestion = questions[currentQuestionIndex]

    return (
        <div className="bg-white rounded-2xl shadow-xl p-8 md:p-12">
            <div className="mb-8">
                <div className="flex justify-between items-center mb-4">
                    <span className={`px-4 py-2 rounded-full text-sm font-semibold ${type === 'frontend'
                        ? 'bg-blue-100 text-blue-700'
                        : 'bg-purple-100 text-purple-700'
                        }`}>
                        {type === 'frontend' ? '💻 Frontend' : '⚙️ Backend'}
                    </span>
                    <span className="text-gray-600 font-medium">
                        Pregunta {currentQuestionIndex + 1} de {questions.length}
                    </span>
                </div>

                <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
                    <div
                        className={`h-full transition-all duration-300 ${type === 'frontend' ? 'bg-blue-500' : 'bg-purple-500'
                            }`}
                        style={{ width: `${((currentQuestionIndex + 1) / questions.length) * 100}%` }}
                    ></div>
                </div>
            </div>

            <QuestionCard
                key={currentQuestion.id}
                question={currentQuestion}
                onAnswer={handleAnswer}
                questionNumber={currentQuestionIndex + 1}
                hasAnswered={answers.length > currentQuestionIndex}
            />
        </div>
    )
}

export default Quiz

