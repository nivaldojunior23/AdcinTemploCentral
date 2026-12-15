/**
 * Configuração central da Edição de Dezembro (Natal) do site institucional
 * da ADCIN Templo Central.
 *
 * Para desativar todos os elementos natalinos em janeiro e restaurar o site
 * padrão instantaneamente, basta alterar `CHRISTMAS_EDITION_ENABLED` para `false`.
 */
export const CHRISTMAS_EDITION_ENABLED = true;

export interface ChristmasPillar {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  reference: string;
  verse: string;
  reflection: string;
}

export interface CampaignCard {
  id: string;
  code: string;
  headline: string;
  body: string;
  footnote: string;
}

export const CHRISTMAS_EDITION = {
  sectionLabel: "Temp. de Natal · Templo Central",
  heroCorners: {
    topLeft: "TEMP. DE",
    topRight: "NATAL",
    bottomLeft: "NATAL",
    bottomRight: "TEMP. DE",
  },
  mangerImage: "/natal-manjedoura.jpg",
  mangerAlt:
    "Manjedoura rústica de madeira com palha iluminada por um feixe suave de luz dourada",
  headlineLead: "Antes das luzes,",
  headlineEmphasis: "Ele veio habitar entre nós.",
  intro:
    "O Natal não começa no brilho das vitrines. Começa em uma manjedoura, onde o próprio Deus entrou na história humana por amor.",
  ctaLabel: "Ver horários dos cultos",
  allLitMessage: "Que a luz de Cristo ilumine a sua casa.",
  campaignCards: [
    {
      id: "promessa",
      code: "01 · A PROMESSA",
      headline: "Deus prometeu que o Messias nasceria em Belém.",
      body: "Maria e José moravam em Nazaré, a mais de 100 km dali. Para cumprir a Sua palavra, o Senhor moveu até um império inteiro.",
      footnote: "PROVÉRBIOS 21:1 · PROVIDÊNCIA",
    },
    {
      id: "humildade",
      code: "02 · A HUMILDADE",
      headline: "O Rei entrou na história numa estrebaria.",
      body: "Deus não moveu Roma por fama ou aparência. Ele escolheu o caminho da simplicidade para caminhar perto de pessoas reais.",
      footnote: "LUCAS 2:1-7 · SIMPLICIDADE",
    },
    {
      id: "coracao",
      code: "03 · O CORAÇÃO",
      headline: "Ele não está atrás da sua fama, está atrás do seu coração.",
      body: "Mesmo quando você se sente pequeno ou invisível, é justamente esse tipo de gente que Deus escolhe exaltar e transformar.",
      footnote: "ROMANOS 8:29 · LUCAS 1:52",
    },
    {
      id: "presenca",
      code: "04 · A PRESENÇA",
      headline: "O Deus que governa palácios conhece o caminho até a sua casa.",
      body: "O verdadeiro Natal lembra que nenhum lar é pequeno demais para receber a graça, a paz e a presença de Jesus.",
      footnote: "ADCIN TEMPLO CENTRAL · DEZEMBRO",
    },
  ] satisfies CampaignCard[],
  cantata: {
    eyebrow: "Convite Especial",
    title: "Cantata de Natal",
    subtitle: "Uma apresentação de Natal",
    date: "25 DEZ",
    weekday: "SEX",
    time: "18H00",
    venue: "ADCIN Templo Central, ao lado do Supermercado Formosa",
    ctaLabel: "Como chegar",
  },
  footerScripture: {
    text: "Glória a Deus nas maiores alturas, e paz na terra entre os homens, a quem ele quer bem.",
    reference: "Lucas 2:14",
  },
  pillars: [
    {
      id: "emanuel",
      number: "01",
      title: "Emanuel",
      subtitle: "Deus conosco",
      reference: "Mateus 1:23",
      verse:
        "Eis que a virgem conceberá e dará à luz um filho, e ele será chamado pelo nome de Emanuel, que traduzido é: Deus conosco.",
      reflection:
        "O verdadeiro Natal lembra que Deus não ficou distante observando a nossa história. Em Jesus, Ele escolheu caminhar ao nosso lado, entrar na nossa realidade e fazer morada entre pessoas reais.",
    },
    {
      id: "luz-do-mundo",
      number: "02",
      title: "Luz do Mundo",
      subtitle: "A luz que vence as trevas",
      reference: "João 1:5, 9",
      verse:
        "A luz resplandece nas trevas, e as trevas não prevaleceram contra ela. Era a luz verdadeira, que ilumina a todo homem.",
      reflection:
        "Mesmo nos dias mais cansativos do ano, a esperança cristã não depende das circunstâncias. Cristo é a luz que não se apaga, trazendo direção, clareza e recomeço para cada família.",
    },
    {
      id: "principe-da-paz",
      number: "03",
      title: "Príncipe da Paz",
      subtitle: "Reconciliação verdadeira",
      reference: "Isaías 9:6",
      verse:
        "Porque um menino nos nasceu, um filho se nos deu. O seu nome será Maravilhoso Conselheiro, Deus Forte, Pai da Eternidade, Príncipe da Paz.",
      reflection:
        "Mais do que uma trégua passageira de fim de ano, Jesus oferece a paz que reconcilia o coração com Deus e restaura os relacionamentos dentro do nosso lar.",
    },
    {
      id: "verbo-feito-carne",
      number: "04",
      title: "Verbo feito carne",
      subtitle: "Graça que habitou entre nós",
      reference: "João 1:14",
      verse:
        "E o Verbo se fez carne e habitou entre nós, cheio de graça e de verdade, e vimos a sua glória.",
      reflection:
        "A grandeza do Natal está na humildade da encarnação. O Rei dos reis veio servir, amar e entregar a própria vida para que pudéssemos pertencer à família de Deus.",
    },
  ] satisfies ChristmasPillar[],
} as const;
