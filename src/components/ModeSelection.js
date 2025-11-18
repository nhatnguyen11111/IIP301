import React from 'react';
import './ModeSelection.css';

const LightningIcon = () => (
  <svg viewBox="0 0 24 24" className="mode-icon-svg" aria-hidden="true">
    <defs>
      <linearGradient id="flashGradient" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#fb7185" />
        <stop offset="100%" stopColor="#f472b6" />
      </linearGradient>
    </defs>
    <path
      d="M13 2L5 14h5l-1 8 8-12h-5l1-8z"
      fill="url(#flashGradient)"
      stroke="#0f172a"
      strokeWidth="0.4"
      strokeLinejoin="round"
    />
  </svg>
);

const ExamIcon = () => (
  <svg viewBox="0 0 24 24" className="mode-icon-svg" aria-hidden="true">
    <defs>
      <linearGradient id="examGradient" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#f472b6" />
        <stop offset="100%" stopColor="#fb7185" />
      </linearGradient>
    </defs>
    <rect
      x="4"
      y="3"
      width="16"
      height="18"
      rx="2.5"
      fill="#020617"
      stroke="rgba(148,163,184,0.6)"
    />
    <rect x="7" y="6" width="10" height="2" rx="1" fill="url(#examGradient)" />
    <rect x="7" y="10" width="8" height="1.6" rx="0.8" fill="#e2e8f0" />
    <rect x="7" y="14" width="6" height="1.6" rx="0.8" fill="#94a3b8" />
    <circle cx="17" cy="16.5" r="1.2" fill="#22c55e" />
  </svg>
);

const ModeSelection = ({ onModeSelect }) => {
  return (
    <div className="mode-selection">
      <div className="mode-container">
        <h1 className="title">IIP301 Practice Quiz</h1>
        <p className="subtitle">Chọn chế độ luyện tập phù hợp với bạn</p>

        <div className="modes">
          <div
            className="mode-card instant-card floating-card"
            onClick={() => onModeSelect('instant')}
          >
            <div className="mode-icon mode-icon--instant">
              <LightningIcon />
            </div>
            <h2>Instant Feedback</h2>
            <p>Xem đáp án và giải thích ngay sau mỗi câu hỏi.</p>
            <button className="mode-btn">Luyện tập nhanh</button>
          </div>

          <div
            className="mode-card exam-card floating-card"
            onClick={() => onModeSelect('exam')}
          >
            <div className="mode-icon mode-icon--exam">
              <ExamIcon />
            </div>
            <h2>Exam Mode</h2>
            <p>Làm hết 50 câu như đề thi thật, xem kết quả sau khi nộp.</p>
            <button className="mode-btn">Vào đề thi</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ModeSelection;
