export interface QuizQuestion {
  question: string;
  options: string[];
  type?: 'multiple' | 'text' | 'final' | 'treasure';
  correctAnswers?: number[];
  description?: string;
  warning?: string;
  image?: string;
}

export const questions: QuizQuestion[] = [
  {
    question: "Você já tentou de tudo e mesmo assim parece que seu corpo trava, como se estivesse sabotando sua evolução?",
    options: [
      "Sim, e é desesperador",
      "Sim, e já me fez desistir\nalgumas vezes", 
      "Sim, mas ainda quero\nvirar o jogo"
    ]
  },
  {
    question: "Você sente inchaço, cansaço, retenção… como se seu corpo estivesse preso numa armadilha invisível?",
    options: [
      "Sim, isso me acompanha\ntodos os dias",
      "Sim, e me atrapalha até\nnas tarefas simples",
      "Sim, e sinto que tem algo\nmais por trás disso"
    ]
  },
  {
    question: "Desvende o segredo por trás de vidas mudadas…",
    description: "Você está prestes a revelar o que ninguém contou. Mas atenção: você só tem mais UMA tentativa. Errou, acabou.",
    warning: "⚠️ Essa é sua última chance. Só 1 em cada 5 consegue desbloquear o acesso real. Escolha com atenção.",
    type: 'multiple',
    correctAnswers: [0, 1, 2, 3],
    options: [
      "Acelerar o metabolismo\nde forma inteligente",
      "Diminuir o inchaço e\na retenção invisível",
      "Controlar a ansiedade que\nsabota o progresso",
      "Ativar queima de gordura\nque não volta"
    ]
  },
  {
    question: "Se amanhã você acordasse com mais energia, menos fome, e já notasse seu corpo mudando… como reagiria?",
    options: [
      "Seria o empurrão\nque eu precisava",
      "Me sentiria vivo\nde novo",
      "Faria o possível para\nmanter essa mudança"
    ]
  },
  {
    question: "Você está quase lá… mas antes, veja quem já passou por isso.",
    description: "👤 Carlos A. - 39 anos\n\"Achei que seria mais uma promessa vazia… até que meu jeans favorito começou a cair sozinho. Nunca imaginei esse resultado.\"\n\n👤 Fernanda M. - 44 anos\n\"Fui sem acreditar. Mas algo dentro de mim pediu pra tentar. Em menos de 10 dias, as pessoas notaram antes de mim.\"\n\n📝 Para continuar, você precisa conectar sua energia com o protocolo. Digite uma palavra que represente seu maior desejo de transformação. Essa palavra será sua chave pessoal de acesso.",
    warning: "Seu acesso está quase expirando. Responda com uma palavra e desbloqueie o restante agora.",
    type: 'text',
    options: [
      "Escreva uma palavra que representa\no que você quer conquistar"
    ]
  },
  {
    question: "Imagine seu reflexo no espelho daqui 4 semanas: medidas reduzidas, autoestima restaurada, mais leveza… o que isso significaria pra você?",
    options: [
      "Que ainda existe\nesperança",
      "Que vale a pena\ntentar de novo",
      "Que agora eu vou\naté o fim"
    ]
  },
  {
    question: "Você deseja receber agora uma análise personalizada + acesso ao protocolo oculto que já está mudando vidas silenciosamente?",
    options: [
      "Sim! Antes que\ntirem do ar",
      "Sim! Estou pronto\npra começar",
      "Sim! Preciso disso\npra ontem"
    ]
  },
  {
    question: "⚠️ PROVA DE FOGO: Nem todo mundo pode ter acesso ao protocolo.",
    description: "🔥 Esta é sua última chance de provar que você merece o acesso exclusivo.\n\nSomente 1 em cada 10 pessoas consegue passar desta etapa final.\n\n🎯 Escolha o baú correto e desbloqueie o protocolo oculto que está transformando vidas em silêncio.\n\n⚡ ATENÇÃO: Você tem apenas UMA tentativa. Escolha com sabedoria:",
    warning: "Falhou aqui? O acesso será bloqueado permanentemente.",
    type: 'treasure',
    options: [
      "🔒 Baú do Norte",
      "🔒 Baú do Sul", 
      "🔒 Baú do Leste",
      "🔒 Baú do Oeste"
    ]
  }
];
