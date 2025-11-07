import React, { useRef, useState } from 'react'
import './Quiz.css'
import QuizCore from '../core/QuizCore';
import QuizData from '../data/quizData2';


const Quiz: React.FC = () => {
  // BG: State initialization
  const quizCoreRef = useRef(new QuizCore(QuizData));
  const quizCore = quizCoreRef.current;
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [currentQuestion, setCurrentQuestion] = useState(quizCore.getCurrentQuestion());
  const numQuestions = quizCore.getTotalQuestions();
  const score = quizCore.getScore();
  const hasNextQuestion = quizCore.hasNextQuestion();
  const buttonText = hasNextQuestion ? 'Next Question' : 'Submit';

  // BG: Event handlers
  const handleOptionSelect = (option: string): void => {
    setSelectedAnswer(option);
  }

  const handleButtonClick = (): void => {
    if(currentQuestion) {
      quizCore.answerQuestion(selectedAnswer ?? '');
    }

    setSelectedAnswer(null);
    
    // BG: If there's a next question, move to it
    if(hasNextQuestion) {
      quizCore.nextQuestion();

      setCurrentQuestion(quizCore.getCurrentQuestion());
    }
    // BG: Otherwise, finalize the quiz
    else {
      setCurrentQuestion(null);
    }
  } 


  if (!currentQuestion) {
    return (
      <div>
        <h2>Quiz Completed</h2>
        <p>Final Score: {score} out of {numQuestions}</p>
      </div>
    );
  }

  return (
    <div>
      <h2>Quiz Question:</h2>
      <p>{currentQuestion.question}</p>
    
      <h3>Answer Options:</h3>
      <ul>
        {currentQuestion.options.map((option) => (
          <li
            key={option}
            onClick={() => handleOptionSelect(option)}
            className={selectedAnswer === option ? 'selected' : ''}
          >
            {option}
          </li>
        ))}
      </ul>

      <h3>Selected Answer:</h3>
      <p>{selectedAnswer ?? 'No answer selected'}</p>

      <button 
        onClick={handleButtonClick}
        className={hasNextQuestion ? 'next' : 'submit'}
        disabled={!selectedAnswer}
      >
        {buttonText}
      </button>
    </div>
  );
};

export default Quiz;