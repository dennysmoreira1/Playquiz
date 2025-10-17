import { useState } from 'react'
import Quiz from './components/Quiz'

function App() {
    const [selectedType, setSelectedType] = useState(null)
    const [isStarted, setIsStarted] = useState(false)

    const handleStart = (type) => {
        setSelectedType(type)
        setIsStarted(true)
    }

    const handleRestart = () => {
        setIsStarted(false)
        setSelectedType(null)
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-8 px-4">
            <div className="max-w-4xl mx-auto">
                {!isStarted ? (
                    <div className="bg-white rounded-2xl shadow-xl p-8 md:p-12">
                        <div className="text-center mb-8">
                            <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
                                🎯 PlayQuiz
                            </h1>
                            <p className="text-lg text-gray-600">
                                Practica tus conocimientos de desarrollo web
                            </p>
                        </div>

                        <div className="grid md:grid-cols-2 gap-6 mt-12">
                            <button
                                onClick={() => handleStart('frontend')}
                                className="group relative overflow-hidden bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white rounded-xl p-8 transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl"
                            >
                                <div className="relative z-10">
                                    <div className="text-5xl mb-4">💻</div>
                                    <h2 className="text-2xl font-bold mb-2">Frontend</h2>
                                    <p className="text-blue-100">
                                        HTML, CSS, JavaScript, React y más
                                    </p>
                                </div>
                            </button>

                            <button
                                onClick={() => handleStart('backend')}
                                className="group relative overflow-hidden bg-gradient-to-r from-purple-500 to-purple-600 hover:from-purple-600 hover:to-purple-700 text-white rounded-xl p-8 transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl"
                            >
                                <div className="relative z-10">
                                    <div className="text-5xl mb-4">⚙️</div>
                                    <h2 className="text-2xl font-bold mb-2">Backend</h2>
                                    <p className="text-purple-100">
                                        Node.js, APIs, bases de datos y más
                                    </p>
                                </div>
                            </button>
                        </div>

                        <div className="mt-12 text-center text-gray-500">
                            <p className="text-sm">
                                Responde 10 preguntas aleatorias y pon a prueba tus conocimientos
                            </p>
                        </div>
                    </div>
                ) : (
                    <Quiz type={selectedType} onRestart={handleRestart} />
                )}
            </div>
        </div>
    )
}

export default App

