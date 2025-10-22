import { useState, useEffect } from 'react'

function App() {
    const [targetNumber, setTargetNumber] = useState(0)
    const [guess, setGuess] = useState('')
    const [attempts, setAttempts] = useState(0)
    const [feedback, setFeedback] = useState('')
    const [gameWon, setGameWon] = useState(false)
    const [guessHistory, setGuessHistory] = useState([])

    // Initialize game
    useEffect(() => {
        resetGame()
    }, [])

    const generateRandomNumber = () => {
        return Math.floor(Math.random() * 100) + 1
    }

    const resetGame = () => {
        setTargetNumber(generateRandomNumber())
        setGuess('')
        setAttempts(0)
        setFeedback('')
        setGameWon(false)
        setGuessHistory([])
    }

    const handleGuess = () => {
        const guessNumber = parseInt(guess)

        if (isNaN(guessNumber) || guessNumber < 1 || guessNumber > 100) {
            setFeedback('Please enter a valid number between 1 and 100')
            return
        }

        const newAttempts = attempts + 1
        setAttempts(newAttempts)
        setGuessHistory(prev => [...prev, guessNumber])

        if (guessNumber === targetNumber) {
            setFeedback(`🎉 Congratulations! You guessed it in ${newAttempts} attempts!`)
            setGameWon(true)
        } else if (guessNumber < targetNumber) {
            setFeedback('📈 Too low! Try a higher number.')
        } else {
            setFeedback('📉 Too high! Try a lower number.')
        }

        setGuess('')
    }

    const handleKeyPress = (e) => {
        if (e.key === 'Enter' && !gameWon) {
            handleGuess()
        }
    }

    const getFeedbackClass = () => {
        if (feedback.includes('Too high')) return 'too-high'
        if (feedback.includes('Too low')) return 'too-low'
        if (feedback.includes('Congratulations')) return 'correct'
        return ''
    }

    return (
        <div className="game-container">
            <h1 className="game-title">🎯 Number Guessing Game</h1>
            <p className="game-info">
                I'm thinking of a number between 1 and 100.<br />
                Can you guess what it is?
            </p>

            <div className="input-section">
                <input
                    type="number"
                    value={guess}
                    onChange={(e) => setGuess(e.target.value)}
                    onKeyPress={handleKeyPress}
                    placeholder="Enter guess"
                    min="1"
                    max="100"
                    className="guess-input"
                    disabled={gameWon}
                />
                <button
                    onClick={handleGuess}
                    disabled={gameWon || !guess}
                    className="guess-button"
                >
                    Guess!
                </button>
            </div>

            <div className={`feedback ${getFeedbackClass()}`}>
                {feedback}
            </div>

            <div className="attempts">
                Attempts: {attempts}
            </div>

            <div className="button-section">
                {gameWon && (
                    <button onClick={resetGame} className="reset-button">
                        Play Again
                    </button>
                )}
                <button onClick={resetGame} className="refresh-button">
                    🔄 New Game
                </button>
            </div>

            {guessHistory.length > 0 && (
                <div className="guess-history">
                    <h3>Your Guesses:</h3>
                    <div className="guess-list">
                        {guessHistory.map((historyGuess, index) => (
                            <span key={index} className="guess-item">
                                {historyGuess}
                            </span>
                        ))}
                    </div>
                </div>
            )}
        </div>
    )
}

export default App