import { useState } from "react";
import { Link } from "react-router-dom";

const questions = [
  {
    question: "Which area do you enjoy the most?",
    options: [
      "Designing websites",
      "Writing code",
      "Working with data",
      "Managing people",
    ],
  },
  {
    question: "Which technology interests you the most?",
    options: [
      "HTML & CSS",
      "JavaScript & React",
      "Python & Data Science",
      "SQL & Databases",
    ],
  },
  {
    question: "What type of work do you prefer?",
    options: [
      "Creative work",
      "Problem solving",
      "Data analysis",
      "Team management",
    ],
  },
  {
    question: "Which skill would you like to improve?",
    options: [
      "UI/UX Design",
      "Programming",
      "Data Analysis",
      "Communication",
    ],
  },
  {
    question: "What is your career goal?",
    options: [
      "Web Developer",
      "Software Developer",
      "Data Analyst",
      "Business / Management",
    ],
  },
];

const results = [
  {
    title: "Web Development",
    icon: "🌐",
    description:
      "You have a strong interest in creating websites and interactive user experiences.",
    skills: ["HTML", "CSS", "JavaScript", "React"],
  },
  {
    title: "Software Development",
    icon: "💻",
    description:
      "You enjoy programming, logical thinking and solving technical problems.",
    skills: ["JavaScript", "Python", "React", "Git"],
  },
  {
    title: "Data Analytics",
    icon: "📊",
    description:
      "You seem interested in working with data, finding patterns and making decisions.",
    skills: ["Python", "SQL", "Excel", "Statistics"],
  },
  {
    title: "Business & Management",
    icon: "📈",
    description:
      "Your answers show an interest in communication, leadership and business decisions.",
    skills: ["Communication", "Leadership", "Management", "Planning"],
  },
];

function Quiz() {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState([]);
  const [result, setResult] = useState(null);

  const handleAnswer = (optionIndex) => {
    const updatedAnswers = [...answers, optionIndex];

    setAnswers(updatedAnswers);

    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      calculateResult(updatedAnswers);
    }
  };

  const calculateResult = (userAnswers) => {
    const scores = [0, 0, 0, 0];

    userAnswers.forEach((answer, index) => {
      scores[answer] += 1;
    });

    const highestScore = Math.max(...scores);
    const resultIndex = scores.indexOf(highestScore);

    const selectedResult = results[resultIndex];

    setResult(selectedResult);

    localStorage.setItem(
      "quizResult",
      JSON.stringify(selectedResult)
    );
  };

  const restartQuiz = () => {
    setCurrentQuestion(0);
    setAnswers([]);
    setResult(null);
  };

  if (result) {
    return (
      <div className="quiz-page">

        <div className="quiz-top">
          <div>
            <p className="quiz-small-title">
              SKILL ASSESSMENT
            </p>

            <h1>
              Your <span>Quiz Result</span> 🎯
            </h1>

            <p className="quiz-subtitle">
              Based on your answers, here is a career direction
              that may match your interests.
            </p>
          </div>

          <Link
            to="/dashboard"
            className="quiz-back-btn"
          >
            ← Back to Dashboard
          </Link>
        </div>

        <div className="quiz-result-card">

          <div className="quiz-result-icon">
            {result.icon}
          </div>

          <p className="quiz-result-label">
            RECOMMENDED CAREER PATH
          </p>

          <h2>{result.title}</h2>

          <p className="quiz-result-description">
            {result.description}
          </p>

          <div className="quiz-result-skills">
            {result.skills.map((skill) => (
              <span key={skill}>
                {skill}
              </span>
            ))}
          </div>

          <div className="quiz-result-actions">

            <button
              className="quiz-restart-btn"
              onClick={restartQuiz}
            >
              🔄 Retake Quiz
            </button>

            <Link
              to="/roadmap"
              className="quiz-roadmap-btn"
            >
              View Career Roadmap →
            </Link>

          </div>

        </div>

      </div>
    );
  }

  const question = questions[currentQuestion];

  const progress = Math.round(
    (currentQuestion / questions.length) * 100
  );

  return (
    <div className="quiz-page">

      {/* HEADER */}
      <div className="quiz-top">

        <div>
          <p className="quiz-small-title">
            SKILL ASSESSMENT
          </p>

          <h1>
            Discover Your <span>Career Path</span> 🎯
          </h1>

          <p className="quiz-subtitle">
            Answer a few simple questions and discover which
            career direction matches your interests.
          </p>
        </div>

        <Link
          to="/dashboard"
          className="quiz-back-btn"
        >
          ← Back to Dashboard
        </Link>

      </div>


      {/* QUIZ CARD */}
      <div className="quiz-card">

        <div className="quiz-progress-top">

          <div>
            <p>QUESTION</p>

            <strong>
              {currentQuestion + 1} / {questions.length}
            </strong>
          </div>

          <span>
            {progress}%
          </span>

        </div>

        <div className="quiz-progress-bar">
          <span
            style={{
              width: `${progress}%`,
            }}
          ></span>
        </div>


        <div className="quiz-question">

          <span className="quiz-question-number">
            Question {currentQuestion + 1}
          </span>

          <h2>
            {question.question}
          </h2>

        </div>


        <div className="quiz-options">

          {question.options.map((option, index) => (

            <button
              key={option}
              className="quiz-option"
              onClick={() => handleAnswer(index)}
            >

              <span className="quiz-option-number">
                {String.fromCharCode(65 + index)}
              </span>

              <span>
                {option}
              </span>

              <strong>→</strong>

            </button>

          ))}

        </div>

      </div>


      {/* INFO */}
      <div className="quiz-info-card">

        <div>💡</div>

        <div>
          <h3>
            There are no wrong answers!
          </h3>

          <p>
            Choose the option that best represents your
            interests and preferences.
          </p>
        </div>

      </div>

    </div>
  );
}

export default Quiz;