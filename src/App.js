import React, { useState } from 'react';
import './App.css';
import ModeSelection from './components/ModeSelection';
import Quiz from './components/Quiz';
import quizData from './data/quizData';

function App() {
  const [mode, setMode] = useState(null);
  const [isStarted, setIsStarted] = useState(false);

  const handleModeSelect = (selectedMode) => {
    setMode(selectedMode);
    setIsStarted(true);
  };

  const handleRestart = () => {
    setMode(null);
    setIsStarted(false);
  };

  return (
    <div className="App">
      {!isStarted ? (
        <ModeSelection onModeSelect={handleModeSelect} />
      ) : (
        <Quiz 
          mode={mode} 
          questions={quizData} 
          onRestart={handleRestart}
        />
      )}
    </div>
  );
}

export default App;
