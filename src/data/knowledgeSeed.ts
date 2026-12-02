import type {
  Discipline,
  LanguagesState,
  PopCultureCase,
} from '../types/journal'
import { COMUNICACAO_DISCIPLINE } from './disciplines/comunicacao'
import { FOTOGRAFIA_DISCIPLINE } from './disciplines/fotografia'
import { FRANCES_DISCIPLINE } from './disciplines/frances'
import { GEOPOLITICA_DISCIPLINE } from './disciplines/geopolitica'
import { HISTORIA_DISCIPLINE } from './disciplines/historia'
import { INGLES_DISCIPLINE } from './disciplines/ingles'
import { MODA_DISCIPLINE } from './disciplines/moda'

export const INITIAL_DISCIPLINES: Discipline[] = [
  MODA_DISCIPLINE,
  HISTORIA_DISCIPLINE,
  GEOPOLITICA_DISCIPLINE,
  FOTOGRAFIA_DISCIPLINE,
  COMUNICACAO_DISCIPLINE,
  FRANCES_DISCIPLINE,
  INGLES_DISCIPLINE,
]

export const INITIAL_LANGUAGES: LanguagesState = {
  vocab: [
    {
      id: 'voc-fr-1',
      language: 'fr',
      term: 'Bonjour / Bonsoir',
      translation: 'Bom dia / Boa noite (ao chegar)',
      pronunciationHint: 'bon-jur / bon-suar',
      example: 'Bonjour, comment allez-vous ?',
      category: 'expressao',
      mastered: false,
      createdAt: '2026-12-01',
    },
    {
      id: 'voc-fr-2',
      language: 'fr',
      term: 'C’est magnifique',
      translation: 'É magnífico / maravilhoso',
      pronunciationHint: 'sé ma-nhi-fik',
      example: 'Cette lumière naturelle, c’est magnifique.',
      category: 'expressao',
      mastered: false,
      createdAt: '2026-12-01',
    },
    {
      id: 'voc-fr-3',
      language: 'fr',
      term: 'Un carnet',
      translation: 'Um caderno / diário de bolso',
      pronunciationHint: 'an car-né',
      example: 'J’écris mes idées dans un carnet.',
      category: 'vocabulario',
      mastered: false,
      createdAt: '2026-12-01',
    },
    {
      id: 'voc-en-1',
      language: 'en',
      term: 'To figure out',
      translation: 'Entender / descobrir / resolver',
      pronunciationHint: 'tu fí-guer áut',
      example: 'I am still trying to figure out the lighting for this photo.',
      category: 'expressao',
      mastered: false,
      createdAt: '2026-12-01',
    },
    {
      id: 'voc-en-2',
      language: 'en',
      term: 'To catch up',
      translation: 'Colocar o assunto em dia',
      pronunciationHint: 'tu quétch âp',
      example: 'Let’s have coffee on my day off and catch up.',
      category: 'expressao',
      mastered: false,
      createdAt: '2026-12-01',
    },
    {
      id: 'voc-en-3',
      language: 'en',
      term: 'Timeless',
      translation: 'Atemporal',
      pronunciationHint: 'táim-les',
      example: 'Classic tailoring creates a timeless silhouette.',
      category: 'vocabulario',
      mastered: false,
      createdAt: '2026-12-01',
    },
  ],
  dialogues: [
    {
      id: 'dlg-fr-1',
      language: 'fr',
      title: 'Em um café em Paris',
      context: 'Pedido educado para iniciantes (A1)',
      lines: [
        {
          speaker: 'Você',
          text: 'Bonjour ! Un café crème, s’il vous plaît.',
          translation: 'Bom dia! Um café com leite, por favor.',
        },
        {
          speaker: 'Atendente',
          text: 'Bien sûr. C’est tout ?',
          translation: 'Claro. Só isso?',
        },
        {
          speaker: 'Você',
          text: 'Oui, merci beaucoup !',
          translation: 'Sim, muito obrigada!',
        },
      ],
      createdAt: '2026-12-01',
    },
    {
      id: 'dlg-en-1',
      language: 'en',
      title: 'Conversando sobre um filme ou álbum',
      context: 'Expressando gosto estético com naturalidade',
      lines: [
        {
          speaker: 'Amigo(a)',
          text: 'What did you think of the photography in that film?',
          translation: 'O que você achou da fotografia daquele filme?',
        },
        {
          speaker: 'Você',
          text: 'I loved the warm color palette and the natural lighting.',
          translation: 'Eu amei a paleta de cores quentes e a iluminação natural.',
        },
      ],
      createdAt: '2026-12-01',
    },
  ],
}

export const INITIAL_POP_CULTURE_CASES: PopCultureCase[] = [
  {
    id: 'pop-taylor',
    artistOrWork: 'Taylor Swift',
    category: 'Música, Narrativa & Indústria Cultural',
    title: 'Construção de "Eras": Identidade Visual, Moda e Narrativa Serializada',
    whatToObserve:
      'Observe como cada ciclo de álbum adota uma paleta cromática específica, tipografia própria, referências de figurino e direção fotográfica coerente (por exemplo, o contraste entre a estética pastoral/analógica de "folklore" e o brilho pop retro-noturno de "Midnights"). Analise como letras, capas e figurinos constroem um universo narrativo unificado.',
    conceptsStudied: [
      'Identidade visual e branding cultural',
      'Storytelling e construção de persona',
      'Semiótica das cores e tipografia',
      'Indústria musical contemporânea',
    ],
    relatedDisciplineIds: ['comunicacao-cultura', 'moda-fashion', 'fotografia', 'ingles'],
    guidingQuestions: [
      'Quais signos visuais (cor, tecido, iluminação) permitem reconhecer uma "era" mesmo sem ouvir a música?',
      'Como o conceito de regravação de catálogo se relaciona com direitos autorais e indústria cultural?',
    ],
    personalAnalysis: '',
  },
  {
    id: 'pop-sabrina',
    artistOrWork: 'Sabrina Carpenter',
    category: 'Moda, Estética Retrô & Humor Pop',
    title: 'Referências dos Anos 1960 e Ironia Visual no Pop Contemporâneo',
    whatToObserve:
      'Repare no uso de silhuetas inspiradas nos anos 1960 e na estética pin-up/vintage (cores pastel, volumes de cabelo, mini comprimentos, direção de arte cinematográfica em capas e videoclipes) combinados com humor autoconsciente nas letras — um diálogo entre nostalgia visual e ironia contemporânea.',
    conceptsStudied: [
      'Releitura de décadas na moda (anos 1960)',
      'Direção de arte e paleta cromática',
      'Ironia e intertextualidade na comunicação',
    ],
    relatedDisciplineIds: ['moda-fashion', 'comunicacao-cultura', 'fotografia', 'ingles'],
    guidingQuestions: [
      'Quais elementos do visual remetem diretamente aos anos 1960 e o que foi atualizado para os anos 2020?',
      'Como o humor altera a leitura de uma estética clássica de glamour?',
    ],
    personalAnalysis: '',
  },
  {
    id: 'pop-jao',
    artistOrWork: 'Jão',
    category: 'Música Brasileira & Direção de Arte',
    title: 'Narrativa por Elementos, Teatralidade e Construção de Espetáculo no Pop Brasileiro',
    whatToObserve:
      'Observe como a discografia de Jão organiza álbuns em torno de conceitos imagéticos fortes (os quatro elementos — terra, ar, água e fogo em "Lobos", "Anti-Herói", "Pirata" e "Super"), refletidos na direção de arte, capas, cenografia de shows e paleta de figurinos.',
    conceptsStudied: [
      'Conceito visual de álbum e cenografia',
      'Storytelling emocional e simbolismo',
      'Cultura pop brasileira contemporânea',
    ],
    relatedDisciplineIds: ['comunicacao-cultura', 'fotografia', 'moda-fashion'],
    guidingQuestions: [
      'Como a escolha de um elemento simbólico guia fotografia, paleta de cores e figurino de um projeto inteiro?',
    ],
    personalAnalysis: '',
  },
  {
    id: 'pop-lagum',
    artistOrWork: 'Lagum',
    category: 'Música Brasileira & Estética Sonora/Visual',
    title: 'Cotidiano, Leveza Estética e Identidade de Banda na Cena Brasileira',
    whatToObserve:
      'Observe como a identidade visual de bandas contemporâneas brasileiras como Lagum traduz proximidade, nostalgia solar e linguagem cotidiana em capas, fotografia analógica/orgânica e videoclipes, contrastando com o maximalismo de grandes estrelas pop internacionais.',
    conceptsStudied: [
      'Estética cotidiana e fotografia orgânica',
      'Posicionamento cultural e autenticidade',
      'Relação entre gênero musical e vestuário',
    ],
    relatedDisciplineIds: ['comunicacao-cultura', 'fotografia', 'moda-fashion'],
    guidingQuestions: [
      'Que diferenças você percebe entre a direção fotográfica intimista de bandas indie/pop brasileiras e a estética de estúdio hiperproduzida?',
    ],
    personalAnalysis: '',
  },
  {
    id: 'pop-qjn',
    artistOrWork: 'QJN & Cultura Digital Contemporânea',
    category: 'Cultura Pop, Comunidade & Linguagem de Internet',
    title: 'Estética Editorial, Linguagem Digital e Referências Compartilhadas',
    whatToObserve:
      'Espaço aberto para registrar e analisar referências ligadas a QJN, séries dos anos 2000 até hoje e fenômenos culturais digitais que você acompanha — observando edição, ritmo de fala, referências visuais, humor e formação de comunidade (sem inventar dados externos: adicione abaixo os links, cenas ou trechos específicos que você quiser estudar!).',
    conceptsStudied: [
      'Comunicação digital e comunidades',
      'Linguagem audiovisual contemporânea',
      'Curadoria cultural pessoal',
    ],
    relatedDisciplineIds: ['comunicacao-cultura', 'moda-fashion'],
    guidingQuestions: [
      'O que faz uma referência cultural digital gerar identificação duradoura em vez de ser apenas passageira?',
    ],
    personalAnalysis: '',
  },
]
