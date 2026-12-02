import type { Discipline } from '../../types/journal'

export const FRANCES_DISCIPLINE: Discipline = {
  id: 'frances',
  name: 'Francês',
  subtitle: 'Do zero à imersão cultural: pronúncia, gramática, diálogos, rotina, moda e cultura francófona',
  description:
    'Trilha gradual e acolhedora começando do zero (A0 → A2): sons e fonética, cumprimentos, artigos, verbos essenciais, perguntas, passado, futuro, expressões cotidianas, vocabulário de moda/fotografia e imersão em músicas e cinema francófono.',
  accentColor: '#713E4D',
  category: 'idiomas',
  isLanguage: 'fr',
  tags: ['Do Zero (A0/A1)', 'Pronúncia', 'Gramática', 'Conversação', 'Cultura Francesa'],
  generalNotes: '',
  booksAndReferences: [
    { id: 'ref-fr-1', title: 'TV5MONDE — Apprendre le français', kind: 'site', url: 'https://apprendre.tv5monde.com', note: 'Exercícios gratuitos por nível (A1 a B2) com vídeos reais.' },
    { id: 'ref-fr-2', title: 'RFI Savoirs — Journal en français facile', kind: 'site', url: 'https://francaisfacile.rfi.fr', note: 'Noticiário diário em francês mais pausado com transcrição gratuita.' },
    { id: 'ref-fr-3', title: 'WordReference — Dicionário Francês–Português', kind: 'site', url: 'https://www.wordreference.com', note: 'Excelente para expressões reais, pronúncia e exemplos de contexto.' },
  ],
  modules: [
    {
      id: 'mod-fr-1',
      title: 'Módulo 1 · Primeiros Passos (A0): Sons, Polidez e Base',
      description: 'Destravando o medo inicial: cumprimentos, regras de leitura, artigos e verbos-chave.',
      lessons: [
        {
          id: 'les-fr-1',
          title: 'Saudações, Polidez e Apresentação Pessoal',
          durationMinutes: 35,
          learnContent:
            'No francês cotidiano, a cortesia abre qualquer porta: dizer "Bonjour" ao entrar em uma loja ou café é quase obrigatório culturalmente.\n\nExpressões essenciais do primeiro dia:\n• Bonjour (bom dia / olá durante o dia) · Bonsoir (boa noite ao chegar) · Bonne nuit (boa noite ao dormir)\n• Salut ! (oi / tchau informal entre amigos)\n• Je m’appelle... (Eu me chamo...) · Enchanté(e) ! (Prazer!)\n• Merci beaucoup (Muito obrigada) · S’il vous plaît (Por favor — formal) · S’il te plaît (informal) · Excusez-moi / Pardon (Com licença / desculpe).',
          observePrompt:
            'Use o botão de áudio no Estúdio de Francês abaixo para ouvir cada expressão e repetir em voz alta 3 vezes.',
          resources: [{ id: 'res-fr1', title: 'TV5MONDE Nível A1', kind: 'site', url: 'https://apprendre.tv5monde.com' }],
          exercises: [
            {
              id: 'ex-fr1-1',
              kind: 'multipla_escolha',
              prompt: 'Como dizer "Boa noite" ao encontrar alguém chegando a um jantar em francês?',
              options: ['Bonjour', 'Bonsoir', 'Bonne nuit'],
              correctOptionIndex: 1,
              explanation: '"Bonsoir" cumprimenta no início da noite; "Bonne nuit" deseja boa noite ao ir dormir.',
            },
            {
              id: 'ex-fr1-2',
              kind: 'aberta',
              prompt: 'Escreva uma apresentação curta de 3 frases sobre você em francês (nome, onde mora e algo de que gosta).',
            },
          ],
          personalNotes: '',
          completed: false,
          mastery: 'em_andamento',
        },
        {
          id: 'les-fr-fonetica',
          title: 'Fonética Essencial: Como Ler Francês Sem Chutar',
          durationMinutes: 40,
          learnContent:
            'Boa notícia para quem fala português: o francês é muito regular na leitura depois que você aprende poucos blocos de letras!\n\n• ou = "u" (bonjour, vous, toujours)\n• au / eau = "ô" (beaucoup, beau, château)\n• oi = "uá" (moi, toi, bonsoir, trois)\n• ai / ei = "é/ê" (j’aime, maison, soleil)\n• ch = "x" (chanson, chic, chocolat)\n• Consoantes finais (s, t, d, p, x, z) quase sempre são mudas (Paris → pa-ri; petit → pe-ti), mas podem soar na "liaison" ligando à vogal seguinte (les amis → lê-za-mi).',
          observePrompt:
            'Leia em voz alta devagar estas 5 palavras aplicando as regras: maison, beaucoup, chanson, bonsoir, toujours.',
          resources: [],
          exercises: [
            {
              id: 'ex-fr-fon-1',
              kind: 'multipla_escolha',
              prompt: 'Qual é o som aproximado do encontro vocálico "oi" em francês (como em "bonsoir" ou "moi")?',
              options: ['"ô"', '"uá"', '"i"'],
              correctOptionIndex: 1,
              explanation: 'O conjunto "oi" em francês soa como "uá" (moi → muá).',
            },
          ],
          personalNotes: '',
          completed: false,
          mastery: 'para_revisar',
        },
        {
          id: 'les-fr-gramatica',
          title: 'Artigos (le, la, un, une) e os Verbos Être (ser/estar) e Avoir (ter)',
          durationMinutes: 40,
          learnContent:
            'Todo substantivo em francês tem gênero (masculino ou feminino):\n• Definidos: le (o), la (a), l’ (antes de vogal/h mudo), les (os/as).\n• Indefinidos: un (um), une (uma), des (uns/umas).\n\nOs dois pilares verbais:\n• Être: je suis, tu es, il/elle/on est, nous sommes, vous êtes, ils/elles sont.\n• Avoir: j’ai, tu as, il/elle/on a, nous avons, vous avez, ils/elles ont.\n\nAtenção simpática: em francês usamos AVOIR para idade e sensações ("J’ai 25 ans" = Tenho 25 anos; "J’ai faim" = Estou com fome).',
          observePrompt:
            'Salve no Estúdio de Francês 5 objetos do seu quarto sempre com o artigo (un / une) para memorizar o gênero desde o início.',
          resources: [],
          exercises: [
            {
              id: 'ex-fr-gr-1',
              kind: 'multipla_escolha',
              prompt: 'Como dizer "Eu tenho um caderno" em francês?',
              options: ['Je suis un carnet', 'J’ai un carnet', 'Tu as un carnet'],
              correctOptionIndex: 1,
              explanation: '"J’ai" é a 1ª pessoa do verbo avoir (ter).',
            },
          ],
          personalNotes: '',
          completed: false,
          mastery: 'para_revisar',
        },
      ],
    },
    {
      id: 'mod-fr-2',
      title: 'Módulo 2 · Cotidiano, Perguntas e Conversação Real',
      description: 'Falando da sua rotina, fazendo perguntas naturais e usando expressões de franceses reais.',
      lessons: [
        {
          id: 'les-fr-rotina',
          title: 'Verbos em -ER e Descrevendo sua Rotina de Folga e Trabalho',
          durationMinutes: 40,
          learnContent:
            'Quase 90% dos verbos franceses terminam em -ER (aimer, parler, travailler, écouter, regarder, étudier) e seguem o mesmo padrão simples no presente:\n\n• je travaille · tu travailles · il/elle/on travaille · nous travaillons · vous travaillez · ils/elles travaillent.\n(Repare que je, tu, il/elle e ils/elles têm a MESMA pronúncia no verbo regular em -ER!)\n\nFrases úteis para sua vida real:\n• "Aujourd’hui, je travaille." (Hoje eu trabalho.)\n• "Demain, c’est mon jour de repos." (Amanhã é meu dia de folga.)\n• "J’étudie le français et la photographie." (Eu estudo francês e fotografia.)',
          observePrompt:
            'Escreva 3 frases contando o que você faz num dia de folga usando verbos em -ER (aimer, écouter, regarder, étudier).',
          resources: [],
          exercises: [
            {
              id: 'ex-fr-rot-1',
              kind: 'aberta',
              prompt: 'Escreva duas frases em francês: uma sobre um dia de trabalho e outra sobre algo que você gosta de fazer na folga.',
            },
          ],
          personalNotes: '',
          completed: false,
          mastery: 'para_revisar',
        },
        {
          id: 'les-fr-perguntas',
          title: 'Negação (ne... pas), Perguntas e Números/Horas',
          durationMinutes: 40,
          learnContent:
            '• Negação: envolve o verbo com "ne ... pas" (ou n’ antes de vogal): "Je ne comprends pas" (Não entendo) · "Je n’ai pas le temps" (Não tenho tempo). Na fala informal rápida, franceses costumam omitir o "ne", mas na escrita ele é essencial.\n• Perguntas fáceis: basta subir a entonação no fim ("Tu aimes ce film ?") ou começar com "Est-ce que..." ("Est-ce que tu parles français ?").\n• Palavras-chave: Qui (quem), Quoi (o quê), Où (onde), Quand (quando), Pourquoi (por quê), Combien (quanto).',
          observePrompt:
            'Pratique transformar 3 frases afirmativas suas em negativas com "ne... pas" e em perguntas com "Est-ce que...".',
          resources: [],
          exercises: [
            {
              id: 'ex-fr-neg-1',
              kind: 'multipla_escolha',
              prompt: 'Como dizer "Eu não falo francês muito bem ainda" corretamente?',
              options: ['Je parle ne pas français', 'Je ne parle pas encore très bien français', 'Ne je parle pas français'],
              correctOptionIndex: 1,
              explanation: 'A estrutura padrão envolve o verbo conjugado: ne + verbo + pas.',
            },
          ],
          personalNotes: '',
          completed: false,
          mastery: 'para_revisar',
        },
        {
          id: 'les-fr-expressoes',
          title: 'Expressões Cotidianas que Fazem Você Soar Natural',
          durationMinutes: 35,
          learnContent:
            'Pequenas expressões usadas o tempo todo na fala real:\n• "D’accord" (Tudo bem / combinado)\n• "Bien sûr !" (Claro!)\n• "C’est vrai ?" (É verdade?)\n• "C’est pas grave" (Não tem problema / tudo bem)\n• "Ça marche !" (Fechado / funciona pra mim!)\n• "J’ai hâte !" (Mal posso esperar!)\n• "Un coup de cœur" (Algo por que você se apaixonou à primeira vista — um livro, filme ou roupa!)',
          observePrompt:
            'Adicione suas 3 expressões favoritas dessa lista ao Estúdio de Francês e ouça a pronúncia.',
          resources: [],
          exercises: [
            {
              id: 'ex-fr-exp-1',
              kind: 'aberta',
              prompt: 'Qual foi seu último "coup de cœur" cultural (um livro, música, filme ou roupa)? Tente responder misturando português e francês se quiser!',
            },
          ],
          personalNotes: '',
          completed: false,
          mastery: 'para_revisar',
        },
      ],
    },
    {
      id: 'mod-fr-3',
      title: 'Módulo 3 · Contando Histórias: Passado e Futuro',
      description: 'Dois tempos simples para falar do que viveu ontem e dos planos da semana.',
      lessons: [
        {
          id: 'les-fr-passado',
          title: 'Passé Composé: Contando o que Aconteceu',
          durationMinutes: 45,
          learnContent:
            'Para falar de ações concluídas no passado em conversas cotidianas, o francês usa o Passé Composé: auxiliar AVOIR (ou ÊTRE em verbos de movimento/reflexivos) + particípio passado.\n\nExemplos simples (verbos -ER ganham -é):\n• "J’ai regardé un film." (Eu assisti a um filme.)\n• "J’ai lu un livre." (Eu li um livro.)\n• "J’ai pris un café." (Eu tomei um café.)\n• Com être (movimento): "Je suis allé(e) à l’église." (Eu fui à igreja.)',
          observePrompt:
            'Tente escrever 2 frases curtas no Passé Composé sobre algo que você fez ontem.',
          resources: [],
          exercises: [
            {
              id: 'ex-fr-pas-1',
              kind: 'aberta',
              prompt: 'Escreva 2 frases no Passé Composé usando "J’ai regardé..." ou "J’ai écouté...".',
            },
          ],
          personalNotes: '',
          completed: false,
          mastery: 'para_revisar',
        },
        {
          id: 'les-fr-futuro',
          title: 'Futur Proche: Planos para a Próxima Folga',
          durationMinutes: 35,
          learnContent:
            'O futuro mais usado no francês falado é facílimo porque é idêntico ao português ("vou fazer")! Usa o verbo ALLER no presente + infinitivo:\n\n• je vais · tu vas · il/elle/on va · nous allons · vous allez · ils/elles vont.\n\nExemplos:\n• "Demain, je vais me reposer." (Amanhã eu vou descansar.)\n• "Je vais étudier la mode." (Eu vou estudar moda.)\n• "Nous allons prendre un café." (Nós vamos tomar um café.)',
          observePrompt:
            'Diga em voz alta 3 planos para a sua próxima folga começando com "Je vais...".',
          resources: [],
          exercises: [
            {
              id: 'ex-fr-fut-1',
              kind: 'multipla_escolha',
              prompt: 'Como dizer "Amanhã eu vou ler" usando o Futur Proche?',
              options: ['Demain, je vais lire', 'Demain, j’ai lire', 'Demain, je suis lire'],
              correctOptionIndex: 0,
              explanation: 'O Futur Proche combina aller conjugado (je vais) + verbo no infinitivo (lire).',
            },
          ],
          personalNotes: '',
          completed: false,
          mastery: 'para_revisar',
        },
      ],
    },
    {
      id: 'mod-fr-4',
      title: 'Módulo 4 · Moda, Arte, Cafés e Imersão Cultural Francófona',
      description: 'Conectando o idioma à moda, fotografia, música e cinema.',
      lessons: [
        {
          id: 'les-fr-cultura',
          title: 'Francês na Prática: Cafés, Moda, Arte e Fotografia',
          durationMinutes: 40,
          learnContent:
            'Vocabulário que liga o idioma diretamente às suas outras paixões no The Journal:\n\n• No café: "Je voudrais un café crème, s’il vous plaît" · "Un croissant" · "L’addition, s’il vous plaît".\n• Moda: la mode (a moda), un vêtement (uma roupa), un tissu (um tecido), la soie (a seda), le lin (o linho), la couture (a costura), un défilé (um desfile).\n• Fotografia e arte: la lumière (a luz), l’ombre (a sombra), un portrait (um retrato), une exposition (uma exposição), un musée (um museu).',
          observePrompt:
            'Monte um diálogo curto no Estúdio de Francês imaginando uma visita a uma exposição ou café.',
          resources: [],
          exercises: [
            {
              id: 'ex-fr-cul-1',
              kind: 'aberta',
              prompt: 'Escreva uma frase simples em francês descrevendo uma fotografia ou roupa que você acha bonita.',
            },
          ],
          personalNotes: '',
          completed: false,
          mastery: 'para_revisar',
        },
        {
          id: 'les-fr-imersao',
          title: 'Imersão Pop e Cultural: Músicas, Filmes e Listening sem Pressão',
          durationMinutes: 40,
          learnContent:
            'A francofonia vai muito além de Paris — inclui Bélgica, Suíça, Canadá (Quebec) e grande parte da África. Para treinar o ouvido com prazer:\n\n1. Ouça uma canção em francês lendo a letra em francês (artistas como Stromae, Angèle, Pomme, Zaz ou clássicos como Édith Piaf oferecem excelente clareza de pronúncia).\n2. Experimente 3 minutos do "Journal en français facile" (RFI) acompanhando o texto.\n3. Não tente traduzir cada palavra: celebre reconhecer 3 expressões novas por vez.',
          observePrompt:
            'Escolha uma música francófona esta semana, ouça lendo a letra e salve 3 palavras novas no Estúdio de Francês.',
          resources: [{ id: 'res-fr-rfi', title: 'RFI — Journal en français facile', kind: 'site', url: 'https://francaisfacile.rfi.fr' }],
          exercises: [
            {
              id: 'ex-fr-im-1',
              kind: 'aberta',
              prompt: 'Anote o nome de uma música ou filme francófono que você ouviu/assistiu e 2 palavras que chamou sua atenção.',
            },
          ],
          personalNotes: '',
          completed: false,
          mastery: 'para_revisar',
        },
      ],
    },
  ],
}
