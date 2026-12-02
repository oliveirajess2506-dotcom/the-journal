import type { Discipline } from '../../types/journal'

export const FRANCES_DISCIPLINE: Discipline = {
  id: 'frances',
  name: 'Francês',
  subtitle: 'Do zero à imersão cultural: pronúncia, gramática essencial, diálogos e cotidiano',
  description:
    'Ambiente dedicado para começar do zero e evoluir gradualmente: sons do francês, gramática de base, vocabulário de cotidiano/moda/cultura, diálogos práticos, músicas e cinema francófono.',
  accentColor: '#713E4D',
  category: 'idiomas',
  isLanguage: 'fr',
  tags: ['Iniciante A0/A1', 'Pronúncia', 'Gramática', 'Diálogos', 'Cultura Francesa'],
  generalNotes: '',
  booksAndReferences: [
    {
      id: 'ref-fr-1',
      title: 'TV5MONDE — Apprendre le français',
      kind: 'site',
      url: 'https://apprendre.tv5monde.com',
      note: 'Exercícios gratuitos por nível (A1 a B2) com vídeos reais.',
    },
    {
      id: 'ref-fr-2',
      title: 'RFI Savoirs — Journal en français facile',
      kind: 'site',
      url: 'https://francaisfacile.rfi.fr',
      note: 'Áudios diários em francês mais pausado com transcrição.',
    },
  ],
  modules: [
    {
      id: 'mod-fr-1',
      title: 'Módulo 1 · Primeiros Passos (A0/A1): Sons, Polidez e Base Gramatical',
      description: 'Começando do zero sem pressa: cumprimentos, sons-chave, artigos e verbos essenciais.',
      lessons: [
        {
          id: 'les-fr-1',
          title: 'Saudações, Polidez e Primeiros Sons do Francês',
          durationMinutes: 35,
          learnContent:
            'Na cultura francesa, começar qualquer interação com "Bonjour" (bom dia) ou "Bonsoir" (boa noite ao chegar) é fundamental. Alguns padrões de leitura destravam a pronúncia rapidamente:\n\n• "ou" soa como "u" (Bonjour → bon-jur; vous → vu).\n• "au" / "eau" soam como "ô" (beaucoup → bô-cu; beau → bô).\n• "oi" soa como "uá" (moi → muá; bonsoir → bon-suar).\n• Consoantes finais (s, t, d, p, x) geralmente são mudas (Paris → pa-ri; salut → sa-lu).',
          observePrompt:
            'Use o botão de áudio no Estúdio de Francês abaixo para ouvir as expressões e repita em voz alta 3 vezes.',
          popCultureConnection:
            'Repare em palavras francesas já presentes na moda e cultura (atelier, silhouette, prêt-à-porter, croissant) e compare a pronúncia brasileira com a francesa.',
          resources: [
            { id: 'res-fr1', title: 'TV5MONDE Nível A1', kind: 'site', url: 'https://apprendre.tv5monde.com' },
          ],
          exercises: [
            {
              id: 'ex-fr1-1',
              kind: 'multipla_escolha',
              prompt: 'Como cumprimentar alguém ao chegar a um restaurante à noite em francês?',
              options: ['Bonjour', 'Bonsoir', 'Au revoir'],
              correctOptionIndex: 1,
              explanation: '"Bonsoir" é usado ao chegar/cumprimentar no fim da tarde e à noite; "Bonne nuit" é usado ao ir dormir.',
            },
            {
              id: 'ex-fr1-2',
              kind: 'aberta',
              prompt: 'Escreva 3 frases curtas de apresentação em francês usando "Je m’appelle..." e "J’aime...".',
            },
          ],
          personalNotes: '',
          completed: false,
          mastery: 'em_andamento',
        },
        {
          id: 'les-fr-gramatica',
          title: 'Artigos (le, la, un, une) e os Verbos Être (ser/estar) e Avoir (ter)',
          durationMinutes: 40,
          learnContent:
            'Assim como no português, os substantivos em francês têm gênero (masculino ou feminino):\n\n• Definidos: le (o), la (a), l’ (antes de vogal/h mudo), les (os/as).\n• Indefinidos: un (um), une (uma), des (uns/umas).\n\nOs dois verbos mais úteis do idioma:\n• Être (ser/estar): je suis, tu es, il/elle est, nous sommes, vous êtes, ils/elles sont.\n• Avoir (ter): j’ai, tu as, il/elle a, nous avons, vous avez, ils/elles ont.\n\nExemplo real: "Je suis brésilienne" (Eu sou brasileira) · "J’ai un appareil photo" (Eu tenho uma câmera fotográfica).',
          observePrompt:
            'Adicione 5 objetos da sua mesa ou quarto no Estúdio de Francês sempre acompanhados do artigo (un / une).',
          resources: [],
          exercises: [
            {
              id: 'ex-fr-gr-1',
              kind: 'multipla_escolha',
              prompt: 'Como se diz "Eu tenho um livro" em francês?',
              options: ['Je suis un livre', 'J’ai un livre', 'Tu as un livre'],
              correctOptionIndex: 1,
              explanation: '"J’ai" é a 1ª pessoa do verbo avoir (ter).',
            },
          ],
          personalNotes: '',
          completed: false,
          mastery: 'para_revisar',
        },
        {
          id: 'les-fr-cultura',
          title: 'Francês na Prática: Cafés, Moda, Fotografia e Imersão Cultural',
          durationMinutes: 40,
          learnContent:
            'Aprender francês fica muito mais leve quando conectado ao que você ama:\n\n• No café: "Je voudrais un café, s’il vous plaît" (Eu gostaria de um café, por favor) · "L’addition, s’il vous plaît" (A conta, por favor).\n• Moda e arte: la mode (a moda), le tissu (o tecido), la lumière (a luz), un tableau (uma pintura), un film (um filme), une chanson (uma música).\n\nDica de imersão: ouça 1 música francesa ou 3 minutos do "Journal en français facile" (RFI) acompanhando a transcrição sem tentar entender 100% de primeira — foque em pescar palavras familiares.',
          observePrompt:
            'Crie no Estúdio de Francês abaixo um mini-diálogo imaginando um passeio em um museu ou livraria em Paris.',
          resources: [
            { id: 'res-fr-rfi', title: 'RFI — Journal en français facile', kind: 'site', url: 'https://francaisfacile.rfi.fr' },
          ],
          exercises: [
            {
              id: 'ex-fr-cul-1',
              kind: 'aberta',
              prompt: 'Anote 3 palavras ou versos de uma música ou filme em francês que você gostaria de investigar.',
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

export const INGLES_DISCIPLINE: Discipline = {
  id: 'ingles',
  name: 'Inglês',
  subtitle: 'Listening, vocabulário vivo, gramática prática, séries, músicas e expressão natural',
  description:
    'Evolua no inglês gradualmente e com prazer: audição ativa com séries e músicas, estruturas gramaticais essenciais, phrasal verbs, pronúncia, leitura e diálogos reais.',
  accentColor: '#5B4B58',
  category: 'idiomas',
  isLanguage: 'en',
  tags: ['Listening', 'Vocabulário', 'Phrasal Verbs', 'Séries & Músicas', 'Conversação'],
  generalNotes: '',
  booksAndReferences: [
    { id: 'ref-en-1', title: 'BBC Learning English', kind: 'site', url: 'https://www.bbc.co.uk/learningenglish', note: 'Séries gratuitas de áudio (6 Minute English) e gramática clara.' },
    { id: 'ref-en-2', title: 'Cambridge Dictionary Online', kind: 'site', url: 'https://dictionary.cambridge.org', note: 'Exemplos naturais e pronúncia UK/US.' },
  ],
  modules: [
    {
      id: 'mod-en-1',
      title: 'Módulo 1 · Listening, Base Gramatical e Expressões Reais',
      description: 'Destravando compreensão auditiva, tempos verbais do cotidiano e blocos de vocabulário.',
      lessons: [
        {
          id: 'les-en-1',
          title: 'Listening Ativo: Estudando com Séries e Músicas em 3 Passos',
          durationMinutes: 30,
          learnContent:
            'Em vez de tentar traduzir um episódio inteiro, use um ciclo leve de 20 minutos:\n\n1. Escolha 1 cena curta (2–3 min) ou 1 estrofe de música que você já gosta.\n2. Assista/ouça com legenda em inglês (ou lendo a letra) e pesque apenas 3 a 5 expressões completas ("chunks"), como "figure out" (descobrir/entender), "catch up" (colocar o papo em dia) ou "it turns out" (acontece que).\n3. Escreva uma frase sua usando cada expressão no Estúdio de Inglês abaixo e ouça a pronúncia.',
          observePrompt:
            'Registre hoje 3 expressões retiradas de uma música ou série em inglês no Estúdio de Inglês.',
          popCultureConnection:
            'Letras narrativas (como em álbuns de Taylor Swift) e diálogos de séries cotidianas dos anos 2000 até hoje são excelentes para absorver ritmo natural da fala.',
          resources: [
            { id: 'res-en1', title: 'BBC Learning English', kind: 'site', url: 'https://www.bbc.co.uk/learningenglish' },
          ],
          exercises: [
            {
              id: 'ex-en1-1',
              kind: 'aberta',
              prompt: 'Anote uma expressão em inglês que você ouviu recentemente, seu sentido real e crie uma frase sua.',
            },
          ],
          personalNotes: '',
          completed: false,
          mastery: 'em_andamento',
        },
        {
          id: 'les-en-rotina',
          title: 'Presente, Passado e Futuro na Rotina Real (Sem Complicação)',
          durationMinutes: 40,
          learnContent:
            'Com apenas três estruturas você já conta quase todo o seu dia em inglês:\n\n• Rotina (Simple Present): "On my days off, I read and study photography." (Nos meus dias de folga, eu leio e estudo fotografia.)\n• Passado (Simple Past): "Yesterday I worked a 12-hour shift." (Ontem trabalhei um turno de 12 horas.)\n• Planos (Going to / Will): "Tomorrow I am going to watch a documentary." (Amanhã vou assistir a um documentário.)\n\nAtenção ao auxiliar de pergunta: "Do you like...?" (presente) e "Did you see...?" (passado).',
          observePrompt:
            'Tente narrar mentalmente por 1 minuto o que você fez na sua última folga usando frases curtas no passado simples.',
          resources: [],
          exercises: [
            {
              id: 'ex-en-rot-1',
              kind: 'multipla_escolha',
              prompt: 'Qual pergunta está gramaticalmente correta no passado em inglês?',
              options: ['Did you watched the film?', 'Did you watch the film?', 'Do you watched the film?'],
              correctOptionIndex: 1,
              explanation: 'Quando usamos o auxiliar "Did", o verbo principal volta para a forma base ("watch").',
            },
          ],
          personalNotes: '',
          completed: false,
          mastery: 'para_revisar',
        },
        {
          id: 'les-en-phrasal',
          title: 'Phrasal Verbs e Vocabulário de Cultura, Moda e Fotografia',
          durationMinutes: 35,
          learnContent:
            'Falantes nativos usam "phrasal verbs" (verbo + preposição com sentido próprio) o tempo inteiro:\n\n• "come across" = encontrar por acaso (ex.: "I came across an old magazine.")\n• "end up" = acabar fazendo/indo parar (ex.: "We ended up staying for hours.")\n• "look into" = investigar/pesquisar mais a fundo\n• "stand out" = se destacar visualmente\n\nVocabulário útil para seus temas: lighting (iluminação), framing (enquadramento), tailoring (alfaiataria), fabric (tecido), timeless (atemporal), storytelling (narrativa).',
          observePrompt:
            'Escolha 2 desses phrasal verbs e salve frases próprias no Estúdio de Inglês abaixo.',
          resources: [
            { id: 'res-en-cam', title: 'Cambridge Dictionary Online', kind: 'site', url: 'https://dictionary.cambridge.org' },
          ],
          exercises: [
            {
              id: 'ex-en-pv-1',
              kind: 'aberta',
              prompt: 'Escreva uma frase em inglês usando "come across" ou "stand out" falando sobre moda, música ou fotografia.',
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
