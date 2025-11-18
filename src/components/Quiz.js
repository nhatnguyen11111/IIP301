import React, { useState, useEffect } from 'react';
import './Quiz.css';
import QuestionCard from './QuestionCard';
import Results from './Results';

const Quiz = ({ mode, questions, onRestart }) => {
  const [shuffledQuestions, setShuffledQuestions] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [userAnswers, setUserAnswers] = useState({});
  const [showAnswer, setShowAnswer] = useState(false);
  const [isFinished, setIsFinished] = useState(false);
  const [showList, setShowList] = useState(true);

  // Shuffle and reset state whenever a new quiz starts
  useEffect(() => {
    const shuffled = [...questions].sort(() => Math.random() - 0.5);
    setShuffledQuestions(shuffled);
    setCurrentIndex(0);
    setUserAnswers({});
    setShowAnswer(false);
    setIsFinished(false);
  }, [questions, mode]);

  const handleAnswer = (answer) => {
    setUserAnswers((prev) => ({
      ...prev,
      [currentIndex]: answer,
    }));

    if (mode === 'instant') {
      setShowAnswer(true);
    }
  };

  const handleNext = () => {
    if (currentIndex < shuffledQuestions.length - 1) {
      setCurrentIndex((prev) => prev + 1);
      setShowAnswer(false);
    } else {
      setIsFinished(true);
    }
  };

  const handlePrevious = () => {
    if (currentIndex > 0) {
      setCurrentIndex((prev) => prev - 1);
      setShowAnswer(false);
    }
  };

  const handleFinish = () => {
    setIsFinished(true);
  };

  const handleJumpTo = (index) => {
    if (index < 0 || index >= shuffledQuestions.length) return;
    setCurrentIndex(index);
    if (mode === 'instant') {
      const hasAnswered = typeof userAnswers[index] === 'number';
      setShowAnswer(hasAnswered);
    } else {
      setShowAnswer(false);
    }
  };

  if (shuffledQuestions.length === 0) {
    return <div className="loading">Loading questions...</div>;
  }

  if (isFinished) {
    return (
      <Results
        questions={shuffledQuestions}
        userAnswers={userAnswers}
        onRestart={onRestart}
      />
    );
  }

  const currentQuestion = shuffledQuestions[currentIndex];
  const progress = ((currentIndex + 1) / shuffledQuestions.length) * 100;

  return (
    <div className="quiz-container">
      <div className="question-list-shell">
        <div className="question-list-header">
          <div>
            <span className="question-list-title">Danh sách câu hỏi</span>
            <span className="question-list-count">
              {shuffledQuestions.length} câu
            </span>
          </div>
          <button
            type="button"
            className="list-toggle"
            onClick={() => setShowList((prev) => !prev)}
          >
            {showList ? 'Ẩn danh sách' : 'Hiện danh sách'}
          </button>
        </div>
        {showList && (
          <div className="question-list-grid">
            {shuffledQuestions.map((_, index) => {
              const isCurrent = index === currentIndex;
              const isAnswered = typeof userAnswers[index] === 'number';
              const classes = [
                'question-pill',
                isCurrent ? 'question-pill-current' : '',
                !isCurrent && isAnswered ? 'question-pill-answered' : ''
              ]
                .filter(Boolean)
                .join(' ');

              return (
                <button
                  key={index}
                  type="button"
                  className={classes}
                  onClick={() => handleJumpTo(index)}
                >
                  {index + 1}
                </button>
              );
            })}
          </div>
        )}
      </div>

      <div className="quiz-header">
        <div className="progress-bar">
          <div className="progress-fill" style={{ width: `${progress}%` }}></div>
        </div>
        <div className="quiz-info">
          <span className="question-counter">
            Câu {currentIndex + 1} / {shuffledQuestions.length}
          </span>
          <button className="exit-btn" onClick={onRestart}>
            Thoát bài
          </button>
        </div>
      </div>

      <QuestionCard
        question={currentQuestion}
        questionNumber={currentIndex + 1}
        selectedAnswer={userAnswers[currentIndex]}
        showAnswer={showAnswer}
        onAnswer={handleAnswer}
        mode={mode}
      />

      <div className="quiz-navigation">
        <button
          className="nav-btn"
          onClick={handlePrevious}
          disabled={currentIndex === 0}
        >
          ← Previous
        </button>

        {mode === 'exam' && currentIndex === shuffledQuestions.length - 1 ? (
          <button className="finish-btn" onClick={handleFinish}>
            Finish Exam
          </button>
        ) : (
          <button
            className="nav-btn next-btn"
            onClick={handleNext}
            disabled={mode === 'instant' && !showAnswer}
          >
            {currentIndex === shuffledQuestions.length - 1 ? 'Finish' : 'Next →'}
          </button>
        )}
      </div>
    </div>
  );
};

export default Quiz;
