import { useState } from "react";
import UrgencyBanner from "@/components/urgency-banner";
import LandingPage from "@/components/landing-page";
import QuizQuestions from "@/components/quiz-questions";
import ResultsPage from "@/components/results-page";

export default function QuizPage() {
  const [currentStep, setCurrentStep] = useState<'landing' | 'quiz' | 'results'>('landing');
  const [answers, setAnswers] = useState<number[]>([]);

  const handleStartQuiz = () => {
    setCurrentStep('quiz');
  };

  const handleQuizComplete = (quizAnswers: number[]) => {
    setAnswers(quizAnswers);
    setCurrentStep('results');
  };

  return (
    <div className="min-h-screen gradient-bg text-white">
      <UrgencyBanner />
      
      <div className="container mx-auto px-6 py-8 max-w-2xl">
        {currentStep === 'landing' && (
          <LandingPage onStartQuiz={handleStartQuiz} />
        )}
        
        {currentStep === 'quiz' && (
          <QuizQuestions onComplete={handleQuizComplete} />
        )}
        
        {currentStep === 'results' && (
          <ResultsPage />
        )}
      </div>
    </div>
  );
}
