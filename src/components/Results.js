import React from 'react';
import './Quiz.css';

const Results = ({ questions, userAnswers, onRestart }) => {
  const totalQuestions = questions.length;

  const correctCount = questions.reduce((count, question, index) => {
    const userAnswer = userAnswers[index];
    if (typeof userAnswer === 'number' && userAnswer === question.correctIndex) {
      return count + 1;
    }
    return count;
  }, 0);

  const percentage = Math.round((correctCount / totalQuestions) * 100);

  return (
    <div className="results-container">
      <div className="results-summary">
        <h1>Quiz Results</h1>
        <p className="score">
          You scored <span>{correctCount}</span> out of{' '}
          <span>{totalQuestions}</span>
        </p>
        <p className="percentage">{percentage}%</p>

        <button className="restart-btn" onClick={onRestart}>
          Take Quiz Again
        </button>
      </div>

      <div className="results-details">
        <h2>Review your answers</h2>
        {questions.map((question, index) => {
          const userAnswer = userAnswers[index];
          const isCorrect = userAnswer === question.correctIndex;

          return (
            <div key={question.id || index} className="result-question">
              <h3>
                {index + 1}. {question.question}
              </h3>
              <ul>
                {question.options.map((option, optionIndex) => {
                  const isUserChoice = userAnswer === optionIndex;
                  const isRightAnswer = question.correctIndex === optionIndex;

                  let className = '';
                  if (isRightAnswer) className += 'correct';
                  if (isUserChoice && !isRightAnswer) className += ' incorrect';

                  return (
                    <li key={optionIndex} className={className}>
                      <span className="option-label">
                        {String.fromCharCode(65 + optionIndex)}.
                      </span>{' '}
                      {option}
                      {isUserChoice && (
                        <span className="your-answer-tag">Your answer</span>
                      )}
                    </li>
                  );
                })}
              </ul>

              {question.explanation && (
                <p className="explanation">{question.explanation}</p>
              )}

              <p className={`result-status ${isCorrect ? 'correct' : 'incorrect'}`}>
                {isCorrect ? 'Correct' : 'Incorrect'}
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Results;


