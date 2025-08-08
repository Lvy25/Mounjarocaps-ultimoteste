import { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight, AlertTriangle, CheckCircle2, X, Lock, Unlock } from "lucide-react";
import { questions } from "@/data/quiz-questions";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

interface QuizQuestionsProps {
  onComplete: (answers: number[]) => void;
}

export default function QuizQuestions({ onComplete }: QuizQuestionsProps) {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<number[]>([]);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [multipleAnswers, setMultipleAnswers] = useState<number[]>([]);
  const [textAnswer, setTextAnswer] = useState("");
  const [showResult, setShowResult] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);
  const [selectedTreasure, setSelectedTreasure] = useState<number | null>(null);
  const [treasureRevealed, setTreasureRevealed] = useState(false);
  const [showCongrats, setShowCongrats] = useState(false);
  const [lastChanceUsed, setLastChanceUsed] = useState(false);

  const currentQ = questions[currentQuestion];

  useEffect(() => {
    setSelectedOption(answers[currentQuestion] ?? null);
    setMultipleAnswers([]);
    setTextAnswer("");
    setShowResult(false);
    setSelectedTreasure(null);
    setTreasureRevealed(false);
    setShowCongrats(false);
    setLastChanceUsed(false);
  }, [currentQuestion, answers]);

  const handleOptionSelect = (optionIndex: number) => {
    if (currentQ.type === 'multiple') {
      const newSelected = multipleAnswers.includes(optionIndex)
        ? multipleAnswers.filter(i => i !== optionIndex)
        : [...multipleAnswers, optionIndex];
      setMultipleAnswers(newSelected);
      return;
    }

    if (currentQ.type === 'treasure') {
      setSelectedTreasure(optionIndex);
      setTreasureRevealed(true);
      
      // Show congratulations popup for 4 seconds
      setTimeout(() => {
        setShowCongrats(true);
        
        setTimeout(() => {
          if (currentQuestion < questions.length - 1) {
            setCurrentQuestion(currentQuestion + 1);
          } else {
            onComplete(answers);
          }
        }, 4000);
      }, 1000);
      return;
    }

    setSelectedOption(optionIndex);
    const newAnswers = [...answers];
    newAnswers[currentQuestion] = optionIndex;
    setAnswers(newAnswers);
    
    // Auto advance after 1 second for normal questions
    if (!currentQ.type || currentQ.type === 'final') {
      setTimeout(() => {
        if (currentQuestion < questions.length - 1) {
          setCurrentQuestion(currentQuestion + 1);
        } else {
          onComplete(newAnswers);
        }
      }, 1000);
    }
  };

  const handleMultipleSubmit = () => {
    if (multipleAnswers.length === 0) return;
    
    // Accept any number of selections (1, 2, or 3 options)
    const hasCorrectAnswers = multipleAnswers.length > 0;
    const isFullyCorrect = currentQ.correctAnswers?.every(answer => multipleAnswers.includes(answer)) && 
                          multipleAnswers.length === currentQ.correctAnswers.length;
    
    setIsCorrect(isFullyCorrect || false);
    setShowResult(true);

    // Allow progression regardless of correctness
    setTimeout(() => {
      if (currentQuestion < questions.length - 1) {
        setCurrentQuestion(currentQuestion + 1);
      } else {
        onComplete(answers);
      }
    }, isFullyCorrect ? 3000 : 1500);
  };

  const handleLastChance = () => {
    setLastChanceUsed(true);
    setTimeout(() => {
      if (currentQuestion < questions.length - 1) {
        setCurrentQuestion(currentQuestion + 1);
      } else {
        onComplete(answers);
      }
    }, 2000);
  };

  const handleTextSubmit = () => {
    if (textAnswer.trim()) {
      setTimeout(() => {
        if (currentQuestion < questions.length - 1) {
          setCurrentQuestion(currentQuestion + 1);
        } else {
          onComplete(answers);
        }
      }, 1000);
    }
  };

  const handleNext = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      onComplete(answers);
    }
  };

  const handlePrevious = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1);
    }
  };

  const progressPercentage = ((currentQuestion + 1) / questions.length) * 100;

  return (
    <div className="animate-in slide-in-from-bottom duration-500 text-center">
      {/* Progress Bar */}
      <div className="mb-8">
        <div className="flex justify-between items-center mb-2">
          <span className="text-sm font-medium">
            Pergunta {currentQuestion + 1} de {questions.length}
          </span>
          <span className="text-sm font-medium">
            {Math.round(progressPercentage)}%
          </span>
        </div>
        <div className="w-full bg-white/20 rounded-full h-3">
          <div 
            className="bg-[var(--orange-cta)] h-3 rounded-full transition-all duration-500"
            style={{ width: `${progressPercentage}%` }}
          />
        </div>
      </div>

      {/* Question Container */}
      <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 mb-8">
        {currentQ.image && !currentQ.type && (
          <div className="mb-6 flex justify-center">
            <img 
              src={currentQ.image} 
              alt="Ilustração da pergunta" 
              className="w-64 h-48 rounded-xl object-cover border-2 border-white/20"
            />
          </div>
        )}
        
        <h2 className="text-2xl md:text-3xl font-bold mb-6 leading-tight text-center">
          {currentQ.question}
        </h2>
        
        {currentQ.description && (
          <div className="bg-white/5 rounded-xl p-6 mb-6">
            <p className="text-lg opacity-90 whitespace-pre-line text-center leading-relaxed">
              {currentQ.description}
            </p>
          </div>
        )}

        {currentQ.type === 'multiple' && (
          <div className="mb-6">
            <p className="text-lg font-semibold text-center mb-4">
              🧪 Para que você acha que serve o protocolo oculto que está transformando milhares de pessoas em silêncio?
            </p>
            <p className="text-center text-orange-400 font-medium mb-6">
              Marque TODAS as respostas corretas abaixo:
            </p>
          </div>
        )}
        
        <div className="space-y-4">
          {currentQ.type === 'text' ? (
            <div className="space-y-4">
              <Input
                type="text"
                placeholder="Digite sua palavra aqui..."
                value={textAnswer}
                onChange={(e) => setTextAnswer(e.target.value)}
                className="w-full p-4 text-lg text-center bg-white/10 border-white/30 text-white placeholder:text-white/60"
              />
              <Button
                onClick={handleTextSubmit}
                disabled={!textAnswer.trim()}
                className="btn-cta text-white font-semibold py-3 px-8 rounded-full disabled:opacity-50 w-full"
              >
                Continuar
              </Button>
            </div>
          ) : currentQ.type === 'treasure' ? (
            <div className="grid grid-cols-2 gap-4">
              {currentQ.options.map((option, index) => (
                <button
                  key={index}
                  onClick={() => handleOptionSelect(index)}
                  disabled={treasureRevealed}
                  className={`treasure-chest p-8 rounded-xl border-2 transition-all duration-500 transform ${
                    selectedTreasure === index && treasureRevealed
                      ? 'selected border-[var(--orange-cta)] bg-[var(--orange-cta)]/20 scale-105'
                      : treasureRevealed
                        ? 'opacity-50 border-white/20 bg-white/5'
                        : 'border-white/30 bg-white/10 hover:bg-white/20 hover:border-[var(--orange-cta)] hover:scale-105'
                  }`}
                >
                  <div className="flex flex-col items-center space-y-3">
                    {selectedTreasure === index && treasureRevealed ? (
                      <Unlock className="w-12 h-12 text-[var(--orange-cta)] animate-pulse" />
                    ) : (
                      <Lock className="w-12 h-12 text-white/70" />
                    )}
                    <span className="text-sm font-medium whitespace-pre-line text-center">
                      {option.replace('🔒 ', '')}
                    </span>
                    {selectedTreasure === index && treasureRevealed && (
                      <div className="text-2xl animate-bounce">🎁</div>
                    )}
                  </div>
                </button>
              ))}
            </div>
          ) : (
            currentQ.options.map((option, index) => (
              <button
                key={index}
                onClick={() => handleOptionSelect(index)}
                className={`quiz-option w-full text-center p-6 rounded-xl border-2 transition-all duration-300 ${
                  currentQ.type === 'multiple'
                    ? multipleAnswers.includes(index)
                      ? 'selected border-[var(--orange-cta)] bg-[var(--orange-cta)]/20'
                      : 'border-white/30 bg-white/5 hover:bg-white/10 hover:border-[var(--orange-cta)]'
                    : selectedOption === index
                      ? 'selected border-[var(--orange-cta)] bg-[var(--orange-cta)]/20'
                      : 'border-white/30 bg-white/5 hover:bg-white/10 hover:border-[var(--orange-cta)]'
                }`}
              >
                {currentQ.type === 'multiple' && (
                  <span className="text-2xl mr-3">
                    {multipleAnswers.includes(index) ? '✅' : '⬜'}
                  </span>
                )}
                <span className="text-lg font-medium leading-relaxed whitespace-pre-line">{option}</span>
              </button>
            ))
          )}
        </div>

        {currentQ.type === 'multiple' && multipleAnswers.length > 0 && !showResult && (
          <div className="mt-6">
            <Button
              onClick={handleMultipleSubmit}
              className="btn-cta text-white font-semibold py-3 px-8 rounded-full w-full"
            >
              Verificar Respostas
            </Button>
          </div>
        )}

        {currentQ.warning && !showResult && (
          <div className="mt-6 bg-red-600/20 backdrop-blur-sm rounded-xl p-4 border border-red-500 text-center">
            <p className="text-red-300 font-semibold">
              <AlertTriangle className="inline w-5 h-5 mr-2" />
              {currentQ.warning}
            </p>
          </div>
        )}

        {showResult && currentQ.type === 'multiple' && !lastChanceUsed && (
          <div className={`mt-6 backdrop-blur-sm rounded-xl p-6 border text-center ${
            isCorrect 
              ? 'bg-green-600/20 border-green-500' 
              : 'bg-orange-600/20 border-orange-500'
          }`}>
            <p className={`font-bold text-xl ${isCorrect ? 'text-green-300' : 'text-orange-300'}`}>
              {isCorrect ? (
                <>
                  <CheckCircle2 className="inline w-6 h-6 mr-2" />
                  ✅ Perfeito! Você decifrou o enigma completo. +4 pontos liberados. Continue para a próxima fase.
                </>
              ) : (
                <>
                  <AlertTriangle className="inline w-6 h-6 mr-2" />
                  ⚡ Resposta parcial aceita! Você pode continuar, mas ainda há uma última chance de conseguir pontos extras.
                </>
              )}
            </p>
            {!isCorrect && (
              <Button
                onClick={handleLastChance}
                className="mt-4 bg-yellow-600 hover:bg-yellow-700 text-white font-semibold py-2 px-6 rounded-full"
              >
                🎯 Usar Última Tentativa (Pontos Extras)
              </Button>
            )}
          </div>
        )}

        {lastChanceUsed && (
          <div className="mt-6 bg-purple-600/20 backdrop-blur-sm rounded-xl p-6 border border-purple-500 text-center">
            <p className="font-bold text-xl text-purple-300">
              🌟 Última tentativa usada! Continuando para a próxima fase...
            </p>
          </div>
        )}

        {treasureRevealed && currentQ.type === 'treasure' && !showCongrats && (
          <div className="mt-6 bg-yellow-600/20 backdrop-blur-sm rounded-xl p-6 border border-yellow-500 text-center">
            <p className="font-bold text-xl text-yellow-300">
              🎉 Parabéns! Você encontrou o tesouro oculto!
            </p>
            <p className="text-lg mt-2 opacity-90">
              O mapa da transformação será revelado em instantes...
            </p>
          </div>
        )}
      </div>

      {/* Congratulations Popup */}
      {showCongrats && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-50 animate-in fade-in duration-500">
          <div className="bg-gradient-to-br from-yellow-500/20 to-orange-500/20 backdrop-blur-md border-2 border-yellow-400 rounded-3xl p-12 text-center max-w-md mx-4 animate-in zoom-in-95 duration-500">
            <div className="text-8xl mb-6 animate-bounce">🎉</div>
            <h3 className="text-3xl font-bold text-yellow-300 mb-4">
              PARABÉNS!
            </h3>
            <p className="text-xl text-white mb-4">
              Você passou na prova de fogo!
            </p>
            <p className="text-lg text-yellow-200 mb-6">
              Seu acesso exclusivo ao protocolo oculto foi liberado
            </p>
            <div className="flex justify-center space-x-2">
              <div className="w-3 h-3 bg-yellow-400 rounded-full animate-pulse"></div>
              <div className="w-3 h-3 bg-yellow-400 rounded-full animate-pulse delay-100"></div>
              <div className="w-3 h-3 bg-yellow-400 rounded-full animate-pulse delay-200"></div>
            </div>
          </div>
        </div>
      )}

      {/* Navigation - Hidden since auto-advance is enabled */}
      <div className="flex justify-center">
        <p className="text-sm opacity-70 text-center">
          Selecione uma opção - a próxima pergunta aparecerá automaticamente
        </p>
      </div>
    </div>
  );
}
