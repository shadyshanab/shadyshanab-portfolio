'use client';

import React, { useState, useEffect, useRef } from 'react';
import Wrapper from '@/layouts/Wrapper';
import HeaderOne from '@/layouts/headers/HeaderOne';
import { gsap } from 'gsap';
import { useI18n } from '@/i18n/I18nProvider';
import { localeInfo } from '@/i18n/config';
import type { QuizQuestion } from '@/data/quiz';

const QuizPage = ({ questions }: { questions: QuizQuestion[] }) => {
  const { t: { quiz: t }, locale } = useI18n();
  const fromEnd = localeInfo[locale].dir === 'rtl' ? -20 : 20;
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [score, setScore] = useState(0);
  const [showScore, setShowScore] = useState(false);
  const [isAnswered, setIsAnswered] = useState(false);

  const questionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Animate question entry
    if (questionRef.current) {
      gsap.fromTo(questionRef.current,
        { opacity: 0, x: fromEnd },
        { opacity: 1, x: 0, duration: 0.5, ease: "power2.out" }
      );
    }
  }, [currentQuestion, fromEnd]);

  const handleOptionClick = (optionId: string, isCorrect: boolean) => {
    if (isAnswered) return;

    setSelectedOption(optionId);
    setIsAnswered(true);

    if (isCorrect) {
      setScore(score + 1);
    }
  };

  const handleNextQuestion = () => {
    const nextQuestion = currentQuestion + 1;
    if (nextQuestion < questions.length) {
      setCurrentQuestion(nextQuestion);
      setSelectedOption(null);
      setIsAnswered(false);
    } else {
      setShowScore(true);
    }
  };

  const restartQuiz = () => {
    setCurrentQuestion(0);
    setScore(0);
    setShowScore(false);
    setSelectedOption(null);
    setIsAnswered(false);
  };

  return (
    <Wrapper>
      <HeaderOne />
      <div className="quiz-area pt-150 pb-150 p-relative theme-bg" style={{ minHeight: '100vh'}}>
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-xl-8 col-lg-10">
              <div className="quiz-wrapper p-3 p-lg-5 bg-white rounded-4 shadow-lg">

                {showScore ? (
                  <div className="score-section text-center">
                    <h2 className="mb-4">{t.completed}</h2>
                    <div className="score-circle mb-4 d-inline-flex align-items-center justify-content-center rounded-circle"
                         style={{ width: '150px', height: '150px', border: '10px solid #4CAF50', fontSize: '2rem', fontWeight: 'bold' }}>
                      <bdi dir="ltr">{score} / {questions.length}</bdi>
                    </div>
                    <p className="fs-5 mb-4">
                      {score === questions.length ? t.perfect :
                       score > questions.length / 2 ? t.great :
                       t.keep}
                    </p>
                    <button onClick={restartQuiz} className="tp-btn-blue-lg tp-btn-hover">
                      {t.restart}
                    </button>
                  </div>
                ) : (
                  <>
                    <div className="quiz-header mb-4 d-flex justify-content-between align-items-center">
                      <span className="text-muted">{t.question} <bdi dir="ltr">{currentQuestion + 1}/{questions.length}</bdi></span>
                      <span className="badge bg-light text-dark border">{t.score} {score}</span>
                    </div>

                    <div className="progress mb-4" style={{ height: '6px' }}>
                      <div
                        className="progress-bar bg-primary"
                        role="progressbar"
                        style={{ width: `${((currentQuestion + 1) / questions.length) * 100}%`, transition: 'width 0.3s ease' }}
                      ></div>
                    </div>

                    <div ref={questionRef}>
                      <h3 className="question-text mb-4 fs-4 fw-bold text-dark">
                        {questions[currentQuestion].question}
                      </h3>

                      <div className="options-list d-flex flex-column gap-3">
                        {questions[currentQuestion].options.map((option) => {
                          let optionClass = "p-3 rounded-3 border d-flex align-items-center cursor-pointer";
                          let icon = <span className="me-3 fw-bold text-secondary">{option.id}</span>;

                          if (isAnswered) {
                            if (option.isCorrect) {
                              optionClass += " bg-success bg-opacity-10 border-success text-success";
                              icon = <span className="me-3 fw-bold text-success">✓</span>;
                            } else if (selectedOption === option.id) {
                              optionClass += " bg-danger bg-opacity-10 border-danger text-danger";
                              icon = <span className="me-3 fw-bold text-danger">✕</span>;
                            } else {
                              optionClass += " opacity-50";
                            }
                          } else {
                            optionClass += " hover-bg-light";
                          }

                          return (
                            <div
                              key={option.id}
                              className={optionClass}
                              onClick={() => handleOptionClick(option.id, option.isCorrect)}
                              style={{ cursor: isAnswered ? 'default' : 'pointer', transition: 'all 0.2s ease' }}
                            >
                              {icon}
                              <span className="fs-6">{option.text}</span>
                            </div>
                          );
                        })}
                      </div>
                    </div>

                    {isAnswered && (
                      <div className="mt-4 text-end">
                        <button
                          onClick={handleNextQuestion}
                          className="tp-btn-blue-lg tp-btn-hover"
                        >
                          {currentQuestion === questions.length - 1 ? t.finish : t.next}
                        </button>
                      </div>
                    )}
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </Wrapper>
  );
};

export default QuizPage;
