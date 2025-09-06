import { useState, useEffect } from 'react'
import './App.css'
import dbtVideo from '../public/dbt.mp4'   

interface QuizOption {
  text: string
  is_correct: boolean
  explanation: string
}

interface QuizQuestion {
  id: number
  question_text: string
  hint: string
  options: QuizOption[]
}

interface QuizData {
  quiz: {
    title: string
    questions: QuizQuestion[]
  }
}

interface QuizResult {
  score: number
  totalQuestions: number
  percentage: number
  grade: string
  answers: any
}

function App() {
  const [activeSection, setActiveSection] = useState('home')
  const [isChatOpen, setIsChatOpen] = useState(false)
  const [chatMessages, setChatMessages] = useState<Array<{text: string, isUser: boolean}>>([])
  const [chatInput, setChatInput] = useState('')
  
  // Quiz states
  const [quizData, setQuizData] = useState<QuizData | null>(null)
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0)
  const [selectedAnswers, setSelectedAnswers] = useState<{[key: number]: number}>({})
  const [showResults, setShowResults] = useState(false)
  const [quizResult, setQuizResult] = useState<QuizResult | null>(null)
  const [showExplanation, setShowExplanation] = useState(false)
  const [currentAnswer, setCurrentAnswer] = useState<number | null>(null)

  const handleChatSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (chatInput.trim()) {
      setChatMessages([...chatMessages, { text: chatInput, isUser: true }])
      // Simulate AI response
      setTimeout(() => {
        setChatMessages(prev => [...prev, { 
          text: "Thank you for your question! I'm here to help you understand the differences between Aadhaar-linked and DBT-enabled Aadhaar-seeded bank accounts. Please ask me anything specific about these topics.", 
          isUser: false 
        }])
      }, 1000)
      setChatInput('')
    }
  }

  // Load quiz data
  useEffect(() => {
    const fetchQuizData = async () => {
      try {
        const response = await fetch('http://localhost:5000/api/quiz')
        const data = await response.json()
        setQuizData(data)
      } catch (error) {
        console.error('Failed to fetch quiz data:', error)
        // Fallback to static data
        setQuizData({
          quiz: {
            title: "DBT Scholarship Awareness Quiz",
            questions: []
          }
        })
      }
    }
    fetchQuizData()
  }, [])

  const handleAnswerSelect = (questionId: number, optionIndex: number) => {
    setSelectedAnswers(prev => ({
      ...prev,
      [questionId]: optionIndex
    }))
    setCurrentAnswer(optionIndex)
    setShowExplanation(true)
  }

  const handleNextQuestion = () => {
    if (currentQuestionIndex < (quizData?.quiz.questions.length || 0) - 1) {
      setCurrentQuestionIndex(prev => prev + 1)
      setShowExplanation(false)
      setCurrentAnswer(null)
    } else {
      handleSubmitQuiz()
    }
  }

  const handleSubmitQuiz = async () => {
    if (!quizData) return

    const questions = quizData.quiz.questions
    let score = 0
    const answers: any = {}

    questions.forEach((question, index) => {
      const selectedAnswer = selectedAnswers[question.id]
      if (selectedAnswer !== undefined && question.options[selectedAnswer].is_correct) {
        score++
      }
      answers[question.id] = selectedAnswer
    })

    const result = {
      score,
      totalQuestions: questions.length,
      percentage: Math.round((score / questions.length) * 100),
      grade: getGrade(Math.round((score / questions.length) * 100)),
      answers
    }

    setQuizResult(result)
    setShowResults(true)

    // Submit to backend
    try {
      await fetch('http://localhost:5000/api/quiz/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(result)
      })
    } catch (error) {
      console.error('Failed to submit quiz:', error)
    }
  }

  const getGrade = (percentage: number): string => {
    if (percentage >= 90) return 'A+'
    if (percentage >= 80) return 'A'
    if (percentage >= 70) return 'B'
    if (percentage >= 60) return 'C'
    if (percentage >= 50) return 'D'
    return 'F'
  }

  const resetQuiz = () => {
    setCurrentQuestionIndex(0)
    setSelectedAnswers({})
    setShowResults(false)
    setQuizResult(null)
    setShowExplanation(false)
    setCurrentAnswer(null)
  }

  const currentQuestion = quizData?.quiz.questions[currentQuestionIndex]

  return (
    <div className="app">
      {/* Navigation Bar */}
      <nav className="navbar">
        <div className="nav-container">
          <div className="nav-logo">
            <span className="logo-icon">🏦</span>
            <span className="logo-text">AadhaarDBT Guide</span>
          </div>
          <div className="nav-links">
            <button 
              className={`nav-link ${activeSection === 'home' ? 'active' : ''}`}
              onClick={() => setActiveSection('home')}
            >
              Home
            </button>
            <button 
              className={`nav-link ${activeSection === 'about' ? 'active' : ''}`}
              onClick={() => setActiveSection('about')}
            >
              About Us
            </button>
            <button 
              className={`nav-link ${activeSection === 'faq' ? 'active' : ''}`}
              onClick={() => setActiveSection('faq')}
            >
              FAQ
            </button>
            <button 
              className={`nav-link ${activeSection === 'quiz' ? 'active' : ''}`}
              onClick={() => setActiveSection('quiz')}
            >
              📝 Quiz
            </button>
            <button 
              className={`nav-link chat-btn ${isChatOpen ? 'active' : ''}`}
              onClick={() => setIsChatOpen(!isChatOpen)}
            >
              🤖 AI Chat
            </button>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="main-content">
        {activeSection === 'home' && (
          <section className="hero-section">
            <div className="hero-content">
              <h1 className="hero-title">
                Understanding Aadhaar-Linked vs DBT-Enabled Bank Accounts
              </h1>
              <p className="hero-subtitle">
                Empowering students with knowledge about secure banking and direct benefit transfers
              </p>
              <div className="hero-stats">
                <div className="stat-item">
                  <span className="stat-number">1.3B+</span>
                  <span className="stat-label">Aadhaar Users</span>
                </div>
                <div className="stat-item">
                  <span className="stat-number">₹3.5L Cr</span>
                  <span className="stat-label">DBT Transfers</span>
                </div>
                <div className="stat-item">
                  <span className="stat-number">100+</span>
                  <span className="stat-label">Schemes Covered</span>
                </div>
              </div>
              <div className="hero-buttons">
                <button className="btn-primary" onClick={() => setActiveSection('about')}>
                  Learn More
                </button>
                <button className="btn-secondary" onClick={() => setIsChatOpen(true)}>
                  Ask AI Assistant
                </button>
              </div>
            </div>
          
            <div className="hero-visual">
              <div className="visual-container">
                <div className="bank-card aadhaar-card">
                  <div className="card-chip"></div>
                  <div className="card-number">**** **** **** 1234</div>
                  <div className="card-holder">Aadhaar Linked</div>
                </div>
                <div className="bank-card dbt-card">
                  <div className="card-chip"></div>
                  <div className="card-number">**** **** **** 5678</div>
                  <div className="card-holder">DBT Enabled</div>
                </div>
              </div>
            </div>
            
            {/* DBT Video Section */}
            <div className="video-section">
              <h3>Understanding DBT System</h3>
              <div className="video-container">
                <video 
                  src={dbtVideo} 
                  autoPlay 
                  loop 
                  controls
                  className="dbt-video"
                >
                  Your browser does not support the video tag.
                </video>
              </div>
              <p className="video-description">
                Watch this informative video to understand how Direct Benefit Transfer (DBT) works and its benefits for students.
              </p>
            </div>
          </section>

          
        )}
            

        {activeSection === 'about' && (
          <section className="about-section">
            <h2>About Our Mission</h2>
            <div className="about-content">
              <div className="about-card">
                <h3>🎯 Our Vision</h3>
                <p>To create awareness among students about the crucial differences between Aadhaar-linked and DBT-enabled Aadhaar-seeded bank accounts, ensuring they make informed financial decisions.</p>
              </div>
              <div className="about-card">
                <h3>📚 Educational Focus</h3>
                <p>We provide comprehensive information about banking security, direct benefit transfers, and how Aadhaar integration enhances financial inclusion and transparency.</p>
              </div>
              <div className="about-card">
                <h3>🔒 Security First</h3>
                <p>Understanding the security features and benefits of both account types helps students protect their financial interests and access government benefits efficiently.</p>
              </div>
            </div>
            <div className="features-grid">
              <div className="feature-item">
                <span className="feature-icon">🔐</span>
                <h4>Secure Banking</h4>
                <p>Learn about enhanced security features</p>
              </div>
              <div className="feature-item">
                <span className="feature-icon">💰</span>
                <h4>Direct Transfers</h4>
                <p>Understand DBT mechanisms</p>
              </div>
              <div className="feature-item">
                <span className="feature-icon">📱</span>
                <h4>Digital Access</h4>
                <p>Mobile banking convenience</p>
              </div>
              <div className="feature-item">
                <span className="feature-icon">📊</span>
                <h4>Transparency</h4>
                <p>Track all transactions easily</p>
              </div>
            </div>
          </section>
        )}

        {activeSection === 'faq' && (
          <section className="faq-section">
            <h2>Frequently Asked Questions</h2>
            <div className="faq-container">
              <div className="faq-item">
                <h3>What is the difference between Aadhaar-linked and DBT-enabled accounts?</h3>
                <p>Aadhaar-linked accounts are connected to your Aadhaar number for identity verification, while DBT-enabled accounts can receive direct benefit transfers from government schemes.</p>
              </div>
              <div className="faq-item">
                <h3>Are both types of accounts secure?</h3>
                <p>Yes, both account types offer enhanced security through Aadhaar authentication, but DBT-enabled accounts have additional verification layers for government transfers.</p>
              </div>
              <div className="faq-item">
                <h3>Can I convert my regular account to DBT-enabled?</h3>
                <p>Yes, you can link your existing bank account with Aadhaar and enable DBT features by visiting your bank branch or using online banking services.</p>
              </div>
              <div className="faq-item">
                <h3>What government schemes use DBT?</h3>
                <p>DBT is used for schemes like PM-KISAN, scholarships, pension payments, and various other government benefits and subsidies.</p>
              </div>
              <div className="faq-item">
                <h3>Is there any additional cost for DBT-enabled accounts?</h3>
                <p>No, there are no additional charges for enabling DBT features on your bank account. It's a free service provided by banks.</p>
              </div>
            </div>
          </section>
        )}

        {activeSection === 'quiz' && (
          <section className="quiz-section">
            {!quizData ? (
              <div className="loading">Loading quiz...</div>
            ) : showResults ? (
              <div className="quiz-results">
                <h2>Quiz Results</h2>
                <div className="result-card">
                  <div className="result-score">
                    <span className="score-number">{quizResult?.score}</span>
                    <span className="score-total">/ {quizResult?.totalQuestions}</span>
                  </div>
                  <div className="result-percentage">
                    <span className="percentage">{quizResult?.percentage}%</span>
                    <span className="grade">Grade: {quizResult?.grade}</span>
                  </div>
                  <div className="result-message">
                    {quizResult && quizResult.percentage >= 80 ? (
                      <p>🎉 Excellent! You have a great understanding of DBT and Aadhaar banking!</p>
                    ) : quizResult && quizResult.percentage >= 60 ? (
                      <p>👍 Good job! You understand the basics well.</p>
                    ) : (
                      <p>📚 Keep learning! Review the FAQ section to improve your knowledge.</p>
                    )}
                  </div>
                  <button className="btn-primary" onClick={resetQuiz}>
                    Take Quiz Again
                  </button>
                </div>
              </div>
            ) : (
              <div className="quiz-container">
                <div className="quiz-header">
                  <h2>{quizData.quiz.title}</h2>
                  <div className="quiz-progress">
                    Question {currentQuestionIndex + 1} of {quizData.quiz.questions.length}
                  </div>
                </div>
                
                {currentQuestion && (
                  <div className="question-container">
                    <div className="question">
                      <h3>{currentQuestion.question_text}</h3>
                      <div className="hint">
                        💡 Hint: {currentQuestion.hint}
                      </div>
                    </div>
                    
                    <div className="options">
                      {currentQuestion.options.map((option, index) => (
                        <button
                          key={index}
                          className={`option ${selectedAnswers[currentQuestion.id] === index ? 'selected' : ''} ${
                            showExplanation && currentAnswer === index 
                              ? option.is_correct 
                                ? 'correct' 
                                : 'incorrect'
                              : ''
                          }`}
                          onClick={() => handleAnswerSelect(currentQuestion.id, index)}
                          disabled={showExplanation}
                        >
                          <span className="option-text">{option.text}</span>
                        </button>
                      ))}
                    </div>
                    
                    {showExplanation && currentAnswer !== null && (
                      <div className="explanation">
                        <h4>Explanation:</h4>
                        <p>{currentQuestion.options[currentAnswer].explanation}</p>
                      </div>
                    )}
                    
                    <div className="quiz-actions">
                      <button 
                        className="btn-primary"
                        onClick={handleNextQuestion}
                        disabled={selectedAnswers[currentQuestion.id] === undefined}
                      >
                        {currentQuestionIndex === quizData.quiz.questions.length - 1 ? 'Submit Quiz' : 'Next Question'}
                      </button>
                    </div>
                  </div>
                )}
              </div>
            )}
          </section>
        )}
      </main>

      {/* AI Chatbot */}
      {isChatOpen && (
        <div className="chat-overlay">
          <div className="chat-container">
            <div className="chat-header">
              <h3>🤖 AI Banking Assistant</h3>
              <button className="close-btn" onClick={() => setIsChatOpen(false)}>×</button>
            </div>
            <div className="chat-messages">
              {chatMessages.length === 0 && (
                <div className="welcome-message">
                  <p>Hello! I'm your AI assistant. Ask me anything about Aadhaar-linked accounts, DBT-enabled accounts, or banking security!</p>
                </div>
              )}
              {chatMessages.map((message, index) => (
                <div key={index} className={`message ${message.isUser ? 'user' : 'ai'}`}>
                  <p>{message.text}</p>
                </div>
              ))}
            </div>
            <form className="chat-input-form" onSubmit={handleChatSubmit}>
              <input
                type="text"
                value={chatInput}
                onChange={(e) => setChatInput(e.target.value)}
                placeholder="Ask me about Aadhaar banking..."
                className="chat-input"
              />
              <button type="submit" className="send-btn">Send</button>
            </form>
          </div>
        </div>
      )}

      {/* Footer */}
      <footer className="footer">
        <div className="footer-content">
          <p>&copy; 2024 AadhaarDBT Guide. Empowering students with banking knowledge.</p>
        </div>
      </footer>
    </div>
  )
}

export default App
