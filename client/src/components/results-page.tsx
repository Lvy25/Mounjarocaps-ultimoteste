import { useState, useEffect } from "react";
import { Clock, CheckCircle, Lock, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function ResultsPage() {
  const [timeLeft, setTimeLeft] = useState(75);
  const [isButtonEnabled, setIsButtonEnabled] = useState(false);
  const [showSuccessMessage, setShowSuccessMessage] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          setIsButtonEnabled(true);
          setShowSuccessMessage(true);
          clearInterval(timer);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const formatTime = (seconds: number) => {
    const minutes = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${minutes.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const handleWhatsAppClick = () => {
    const message = encodeURIComponent("Olá, quero começar minha transformação agora!");
    window.open(`https://wa.me/5585981017845?text=${message}`, '_blank');
  };

  return (
    <div className="text-center animate-in slide-in-from-bottom duration-500">
      <div className="mb-8">
        <h1 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">
          Sua chance está aqui, aguarde…
        </h1>
        <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 mb-8">
          <p className="text-2xl font-bold text-[var(--orange-cta)] mb-4">
            🎁 Você achou! A transformação começa agora.
          </p>
          <p className="text-lg opacity-90 leading-relaxed">
            Mas lembre-se: essa chance some rápido. Prepare-se.
          </p>
        </div>
        <p className="text-xl md:text-2xl font-medium opacity-90 leading-relaxed mb-8">
          O vídeo revela os bastidores do protocolo oculto. O botão será liberado em{" "}
          <span className="text-[var(--orange-cta)] font-bold">{timeLeft}</span> segundos.
        </p>
      </div>

      {/* Video Container */}
      <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 mb-8">
        <div className="aspect-video rounded-xl overflow-hidden">
          <iframe 
            width="100%" 
            height="100%" 
            src="https://www.youtube.com/embed/BQNLK85bgpY?autoplay=1&mute=0" 
            title="Protocolo Oculto" 
            frameBorder="0" 
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
            allowFullScreen
            className="w-full h-full"
          />
        </div>
      </div>

      {/* Timer Section */}
      {!isButtonEnabled && (
        <div className="bg-red-600/20 backdrop-blur-sm rounded-2xl p-6 mb-8 border-2 border-red-500 text-center">
          <div className="text-2xl font-bold mb-4">
            <Clock className="inline w-6 h-6 mr-2 text-red-400" />
            Liberando acesso em: <span className="text-red-400">{formatTime(timeLeft)}</span>
          </div>
          <p className="text-lg opacity-90">
            Aguarde a liberação do botão exclusivo...
          </p>
        </div>
      )}

      {/* WhatsApp Button */}
      <div className="mb-4">
        <Button
          onClick={handleWhatsAppClick}
          disabled={!isButtonEnabled}
          className={`btn-cta text-white font-bold py-4 px-8 rounded-full text-xl w-full md:w-auto ${
            !isButtonEnabled 
              ? 'opacity-50 cursor-not-allowed' 
              : 'hover:animate-pulse-glow'
          }`}
        >
          {isButtonEnabled ? (
            <>
              <MessageCircle className="inline w-5 h-5 mr-2" />
              🔓 Liberar meu acesso agora! 🚀
            </>
          ) : (
            <>
              <Lock className="inline w-5 h-5 mr-2" />
              🔓 Aguarde a liberação...
            </>
          )}
        </Button>
      </div>

      {/* Success Message */}
      {showSuccessMessage && (
        <div className="bg-green-600/20 backdrop-blur-sm rounded-xl p-4 border border-green-500 animate-in fade-in duration-500 text-center">
          <p className="text-green-300 font-semibold">
            <CheckCircle className="inline w-5 h-5 mr-2" />
            Parabéns por desbloquear o acesso! Fale aqui com um atendente exclusivo para começar sua transformação agora.{" "}
            <span className="text-red-400 font-bold">RESTAM 6 VAGAS!</span>
          </p>
        </div>
      )}
    </div>
  );
}
