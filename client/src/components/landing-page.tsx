import { Lock } from "lucide-react";

interface LandingPageProps {
  onStartQuiz: () => void;
}

export default function LandingPage({ onStartQuiz }: LandingPageProps) {
  return (
    <div className="text-center animate-in fade-in duration-500">
      <div className="mb-8">
        <h1 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">
          Algo está travando seu corpo. Está pronto para desbloquear?
        </h1>
        <p className="text-xl md:text-2xl font-medium opacity-90 leading-relaxed">
          Descubra o método oculto que está transformando vidas em silêncio.
        </p>
      </div>
      
      <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 mb-8">
        <h2 className="text-2xl font-bold mb-4 text-[var(--orange-cta)]">
          <Lock className="inline w-6 h-6 mr-2" />
          ACESSO RESTRITO
        </h2>
        <p className="text-lg opacity-90">
          Quiz exclusivo para pessoas comprometidas com a transformação
        </p>
      </div>

      <button 
        onClick={onStartQuiz}
        className="btn-cta text-white font-bold py-4 px-8 rounded-full text-xl w-full md:w-auto hover:animate-pulse-glow"
      >
        <Lock className="inline w-5 h-5 mr-2" />
        👉 Quero desbloquear agora
      </button>
    </div>
  );
}
