import React, { useState } from "react";

// Sample dynamic questions array
const questions = [
  {
    id: 1,
    question: "Which activity do you enjoy the most?",
    options: [
      { text: "Solving math problems", type: "Science" },
      { text: "Writing stories or poems", type: "Arts" },
      { text: "Managing budgets or accounts", type: "Commerce" },
    ],
  },
  {
    id: 2,
    question: "What kind of books do you prefer?",
    options: [
      { text: "Science & Technology", type: "Science" },
      { text: "Novels & Literature", type: "Arts" },
      { text: "Business & Economics", type: "Commerce" },
    ],
  },
  {
    id: 3,
    question: "Which skill do you like to develop?",
    options: [
      { text: "Analytical thinking", type: "Science" },
      { text: "Creativity & Expression", type: "Arts" },
      { text: "Financial & Entrepreneurial skills", type: "Commerce" },
    ],
  },
];

function Quiz() {
  const [current, setCurrent] = useState(0);
  const [answers, setAnswers] = useState([]);
  const [showResult, setShowResult] = useState(false);

  // Handle option selection
  const handleAnswer = (type) => {
    setAnswers([...answers, type]);
    if (current < questions.length - 1) {
      setCurrent(current + 1);
    } else {
      setShowResult(true);
    }
  };

  // Calculate result based on most selected type
  const getResult = () => {
    const count = answers.reduce((acc, type) => {
      acc[type] = (acc[type] || 0) + 1;
      return acc;
    }, {});
    const maxType = Object.keys(count).reduce((a, b) => (count[a] > count[b] ? a : b));
    return maxType;
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center px-4 py-12">
      {!showResult ? (
        <div className="bg-white p-8 rounded-lg shadow-lg max-w-xl w-full">
          <h2 className="text-2xl font-bold mb-6">
            Question {current + 1} of {questions.length}
          </h2>
          <p className="mb-6 text-lg">{questions[current].question}</p>
          <div className="flex flex-col space-y-4">
            {questions[current].options.map((option, idx) => (
              <button
                key={idx}
                onClick={() => handleAnswer(option.type)}
                className="bg-indigo-900 text-white px-4 py-3 rounded hover:bg-indigo-700 transition"
              >
                {option.text}
              </button>
            ))}
          </div>
        </div>
      ) : (
        <div className="bg-white p-8 rounded-lg shadow-lg max-w-xl w-full text-center">
          <h2 className="text-3xl font-bold mb-6">Your Suggested Stream</h2>
          <p className="text-xl mb-6">Based on your answers, you are best suited for:</p>
          <span className="text-2xl font-semibold text-emerald-600">{getResult()}</span>
          <div className="mt-8">
            <button
              onClick={() => {
                setCurrent(0);
                setAnswers([]);
                setShowResult(false);
              }}
              className="bg-emerald-500 text-white px-6 py-3 rounded hover:bg-emerald-600 transition"
            >
              Retake Quiz
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default Quiz;
