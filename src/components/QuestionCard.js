import React from 'react';
import './Quiz.css';

const QuestionCard = ({
  question,
  questionNumber,
  selectedAnswer,
  showAnswer,
  onAnswer,
  mode
}) => {
  const handleOptionClick = (index) => {
    if (typeof selectedAnswer === 'number') return;
    onAnswer(index);
  };

  const isInstantMode = mode === 'instant';

  return (
    <div className="question-card">
      <div className="question-header">
        <span className="badge">
          Question {questionNumber}
        </span>
        <h2 className="question-text">{question.question}</h2>
      </div>

      <div className="options-grid">
        {question.options.map((option, index) => {
          const isSelected = selectedAnswer === index;
          const isCorrect = question.correctIndex === index;

          let optionClass = 'option';
          if (isInstantMode && showAnswer && isCorrect) {
            optionClass += ' option-correct';
          } else if (isInstantMode && showAnswer && isSelected && !isCorrect) {
            optionClass += ' option-incorrect';
          } else if (isSelected) {
            optionClass += ' option-selected';
          }

          return (
            <button
              key={index}
              className={optionClass}
              onClick={() => handleOptionClick(index)}
            >
              <span className="option-index">
                {String.fromCharCode(65 + index)}
              </span>
              <span className="option-text">{option}</span>
            </button>
          );
        })}
      </div>

      {isInstantMode && showAnswer && (
        <div className="answer-explanation">
          <h3>Correct answer:</h3>
          <p className="answer-text">
            {question.options[question.correctIndex]}
          </p>
          {question.explanation && (
            <p className="explanation">{question.explanation}</p>
          )}
        </div>
      )}
    </div>
  );
};

export default QuestionCard;


