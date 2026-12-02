import type { Discipline } from '../../types/journal'

export const INGLES_DISCIPLINE: Discipline = {
  id: 'ingles',
  name: 'Inglês',
  subtitle: 'Do básico à fluência natural: listening, pronúncia, gramática prática, phrasal verbs, séries e música',
  description:
    'Evolua no inglês gradualmente e com leveza: audição ativa com séries e músicas, pronúncia dos sons mais desafiadores, gramática descomplicada, preposições, phrasal verbs, Present Perfect, conversação, leitura e escrita real.',
  accentColor: '#5B4B58',
  category: 'idiomas',
  isLanguage: 'en',
  tags: ['Listening', 'Pronúncia', 'Gramática Prática', 'Phrasal Verbs', 'Séries & Músicas'],
  generalNotes: '',
  booksAndReferences: [
    { id: 'ref-en-1', title: 'BBC Learning English', kind: 'site', url: 'https://www.bbc.co.uk/learningenglish', note: 'Séries gratuitas de áudio (6 Minute English), vocabulário e gramática.' },
    { id: 'ref-en-2', title: 'Cambridge Dictionary Online', kind: 'site', url: 'https://dictionary.cambridge.org', note: 'Definições claras com pronúncia britânica e americana.' },
    { id: 'ref-en-3', title: 'YouGlish (Pronúncia em contexto real)', kind: 'site', url: 'https://youglish.com', note: 'Permite ouvir qualquer palavra pronunciada por falantes reais em vídeos.' },
  ],
  modules: [
    {
      id: 'mod-en-1',
      title: 'Módulo 1 · Listening, Pronúncia e Tempos Essenciais',
      description: 'Treinando ouvido, fala e a base da comunicação do dia a dia.',
      lessons: [
        {
          id: 'les-en-1',
          title: 'Listening Ativo: Como Estudar com Séries e Músicas em 3 Passos',
          durationMinutes: 30,
          learnContent:
            'Transforme 20 minutos de música ou série em aprendizado real sem cansaço:\n\n1. Escolha 1 cena curta (2–3 minutos) ou 1 estrofe de música que você já ama.\n2. Assista/ouça com legenda em inglês (ou lendo a letra) e pesque apenas 3 a 5 blocos inteiros ("chunks"), como "figure out" (descobrir/entender), "catch up" (colocar o papo em dia) ou "it turns out" (acontece que).\n3. Salve cada expressão no Estúdio de Inglês abaixo, ouça a pronúncia e escreva uma frase sua.',
          observePrompt:
            'Registre hoje 3 expressões pescadas de uma música ou série no Estúdio de Inglês.',
          popCultureConnection:
            'Letras narrativas (como em álbuns de Taylor Swift) e diálogos cotidianos de séries dos anos 2000 até hoje são fontes riquíssimas de inglês real.',
          resources: [{ id: 'res-en1', title: 'BBC Learning English', kind: 'site', url: 'https://www.bbc.co.uk/learningenglish' }],
          exercises: [
            {
              id: 'ex-en1-1',
              kind: 'aberta',
              prompt: 'Anote uma expressão em inglês que você ouviu recentemente em uma música ou série e crie uma frase sua usando-a.',
            },
          ],
          personalNotes: '',
          completed: false,
          mastery: 'em_andamento',
        },
        {
          id: 'les-en-pronuncia',
          title: 'Pronúncia Sem Medo: TH, R, Vogais Curtas vs. Longas e Ritmo',
          durationMinutes: 35,
          learnContent:
            'Ter sotaque é completamente normal — o objetivo da pronúncia é clareza e confiança! Quatro detalhes fazem enorme diferença para brasileiros:\n\n• TH (think / this): encoste suavemente a ponta da língua entre os dentes (sem virar "s" nem "f").\n• Vogal curta vs. longa: "live" (morar — i curto relaxado) × "leave" (sair — ii longo sorrindo); "sheet" × "shit".\n• Palavras terminadas em consoante não ganham "i" extra no fim (ex.: "book" termina seco no k, não "búqui").\n• Connected speech: nativos ligam palavras ("want to" → "wanna"; "going to" → "gonna") — conhecer isso destrava muito o listening!',
          observePrompt:
            'Teste ouvir e repetir no Estúdio de Inglês o par "live / leave" e a frase "I think this is timeless".',
          resources: [{ id: 'res-en-yg', title: 'YouGlish', kind: 'site', url: 'https://youglish.com' }],
          exercises: [
            {
              id: 'ex-en-pr-1',
              kind: 'observacao',
              prompt: 'Qual som do inglês você sente que ainda trava um pouco ao falar em voz alta? Anote 3 palavras com esse som para praticar.',
            },
          ],
          personalNotes: '',
          completed: false,
          mastery: 'para_revisar',
        },
        {
          id: 'les-en-rotina',
          title: 'Presente, Passado e Futuro na Rotina Real',
          durationMinutes: 40,
          learnContent:
            'Com apenas três tempos verbais você já comunica 80% do cotidiano:\n\n• Simple Present (rotina e gostos): "On my days off, I read and study photography." (Atenção ao -s em he/she/it: "She loves fashion.")\n• Simple Past (passado concluído): "Yesterday I worked a 12-hour shift and watched a series."\n• Futuro (going to para planos / will para decisões na hora): "Tomorrow I am going to visit a museum."',
          observePrompt:
            'Escreva no caderno ou diga em voz alta 3 frases contando como foi ontem e o que planeja para sua próxima folga.',
          resources: [],
          exercises: [
            {
              id: 'ex-en-rot-1',
              kind: 'multipla_escolha',
              prompt: 'Qual pergunta está correta no passado em inglês?',
              options: ['Did you watched the movie?', 'Did you watch the movie?', 'Do you watched the movie?'],
              correctOptionIndex: 1,
              explanation: 'Quando o auxiliar "Did" já marca o passado, o verbo principal fica na forma base ("watch").',
            },
          ],
          personalNotes: '',
          completed: false,
          mastery: 'para_revisar',
        },
      ],
    },
    {
      id: 'mod-en-2',
      title: 'Módulo 2 · Perguntas, Preposições e Phrasal Verbs',
      description: 'Os detalhes práticos que separam o inglês travado do inglês natural.',
      lessons: [
        {
          id: 'les-en-perguntas',
          title: 'Fazendo Perguntas Naturais (Do, Does, Did, Can, Would)',
          durationMinutes: 35,
          learnContent:
            'Em inglês, perguntas quase sempre pedem um verbo auxiliar antes do sujeito:\n\n• Presente: "Do you like this song?" / "Does she live here?"\n• Passado: "Did you enjoy the book?"\n• Com verbo To Be (não precisa de do/did!): "Are you ready?" / "Was it good?"\n• Pedidos gentis: "Could you repeat that, please?" / "Would you like some coffee?"',
          observePrompt:
            'Preste atenção na próxima série em inglês em como perguntas começam quase sempre com "Do you...", "Did you...", "Are you..." ou "What did...".',
          resources: [],
          exercises: [
            {
              id: 'ex-en-per-1',
              kind: 'multipla_escolha',
              prompt: 'Qual é a forma mais educada de pedir um café em inglês?',
              options: ['Give me coffee.', 'I would like a coffee, please.', 'Do you coffee?'],
              correctOptionIndex: 1,
              explanation: '"I would like..." (ou "Could I have...") é a forma natural e polida em inglês.',
            },
          ],
          personalNotes: '',
          completed: false,
          mastery: 'para_revisar',
        },
        {
          id: 'les-en-preposicoes',
          title: 'Preposições Reais (In, On, At, For, Since) Sem Decorar Tabelas',
          durationMinutes: 35,
          learnContent:
            'Pense nas preposições de tempo e lugar como um funil do mais amplo para o mais pontual:\n\n• IN (amplo — meses, anos, estações, dentro de espaços): in December, in 2026, in Brazil, in my room.\n• ON (médio — dias específicos, datas, superfícies): on Tuesday, on my day off, on the table.\n• AT (ponto exato — horas, endereços/pontos específicos): at 8:00 AM, at home, at the museum.\n\nE para duração: FOR + quantidade de tempo ("for two hours") × SINCE + ponto de início ("since 2024").',
          observePrompt:
            'Crie 3 frases sobre sua semana usando uma vez IN, uma vez ON e uma vez AT.',
          resources: [],
          exercises: [
            {
              id: 'ex-en-prep-1',
              kind: 'multipla_escolha',
              prompt: 'Complete corretamente: "My shift starts ___ 8:00 AM ___ Wednesday."',
              options: ['in / on', 'at / on', 'on / at'],
              correctOptionIndex: 1,
              explanation: 'Usamos AT para horas exatas (at 8:00 AM) e ON para dias da semana (on Wednesday).',
            },
          ],
          personalNotes: '',
          completed: false,
          mastery: 'para_revisar',
        },
        {
          id: 'les-en-phrasal',
          title: 'Phrasal Verbs e Expressões Cotidianas',
          durationMinutes: 40,
          learnContent:
            'Phrasal verbs (verbo + preposição com sentido próprio) aparecem em praticamente toda conversa, música e série:\n\n• come across = encontrar por acaso ("I came across a great article.")\n• end up = acabar indo parar / fazendo ("We ended up talking for hours.")\n• look forward to = estar ansioso(a)/animado(a) para ("I’m looking forward to my day off.")\n• stand out = destacar-se ("Her red coat really stood out.")\n• turn out = revelar-se / acabar sendo ("It turned out better than I expected.")',
          observePrompt:
            'Salve 2 desses phrasal verbs no Estúdio de Inglês criando exemplos ligados à sua rotina.',
          resources: [{ id: 'res-en-cam', title: 'Cambridge Dictionary Online', kind: 'site', url: 'https://dictionary.cambridge.org' }],
          exercises: [
            {
              id: 'ex-en-pv-1',
              kind: 'aberta',
              prompt: 'Escreva uma frase em inglês usando "come across", "stand out" ou "look forward to".',
            },
          ],
          personalNotes: '',
          completed: false,
          mastery: 'para_revisar',
        },
      ],
    },
    {
      id: 'mod-en-3',
      title: 'Módulo 3 · Present Perfect e Fluidez na Conversação',
      description: 'Desbloqueando um dos pontos mais úteis do inglês e ganhando ritmo para conversar.',
      lessons: [
        {
          id: 'les-en-perfect',
          title: 'Present Perfect Sem Mistério (I have seen × I saw)',
          durationMinutes: 40,
          learnContent:
            'A diferença entre Simple Past e Present Perfect fica clara com uma pergunta simples: "O tempo já está fechado no passado ou ainda tem ponte com o agora?"\n\n• Simple Past (tempo fechado, "quando" importa): "I watched that movie yesterday." (ontem já acabou).\n• Present Perfect — have/has + particípio (experiência de vida sem data exata ou algo que começou antes e continua agora): "I have read that book twice" (já li — experiência de vida) · "I have studied photography since December" (começou antes e continua).',
          observePrompt:
            'Observe em entrevistas de artistas ou séries quantas vezes aparece "Have you ever...?" (Você já... alguma vez na vida?).',
          resources: [],
          exercises: [
            {
              id: 'ex-en-pp-1',
              kind: 'multipla_escolha',
              prompt: 'Qual frase pergunta corretamente "Você já visitou Paris alguma vez na vida?"?',
              options: ['Did you ever visited Paris?', 'Have you ever been to Paris?', 'Are you ever been to Paris?'],
              correctOptionIndex: 1,
              explanation: '"Have you ever + particípio?" é a estrutura clássica para perguntar sobre experiências de vida.',
            },
          ],
          personalNotes: '',
          completed: false,
          mastery: 'para_revisar',
        },
        {
          id: 'les-en-conversacao',
          title: 'Conversação Natural: Conectores, Opiniões e "Ganhando Tempo"',
          durationMinutes: 35,
          learnContent:
            'Falar com fluidez não significa nunca pausar — significa saber preencher pausas naturalmente em inglês:\n\n• Para dar opinião: "In my opinion...", "I feel like...", "What I love about it is..."\n• Para concordar/discordar com leveza: "That makes sense", "I see what you mean, though..."\n• Para ganhar 2 segundos pensando: "Actually...", "Well, let me think...", "To be honest..."\n• Conectores que elevam sua fala: "however" (porém), "even though" (embora), "besides" (além disso).',
          observePrompt:
            'Pratique responder em voz alta (para si mesma por 1 minuto): "What kind of movies or music do you enjoy, and why?" usando pelo menos 2 conectores acima.',
          resources: [],
          exercises: [
            {
              id: 'ex-en-conv-1',
              kind: 'aberta',
              prompt: 'Escreva um mini-parágrafo de 3 linhas em inglês dando sua opinião sobre um livro, álbum ou filme usando "What I love about it is...".',
            },
          ],
          personalNotes: '',
          completed: false,
          mastery: 'para_revisar',
        },
      ],
    },
    {
      id: 'mod-en-4',
      title: 'Módulo 4 · Leitura, Escrita e Cultura Pop em Inglês',
      description: 'Usando o inglês como porta de acesso a revistas, livros, música e cinema.',
      lessons: [
        {
          id: 'les-en-leitura',
          title: 'Leitura e Escrita Natural: Artigos, Revistas e Notas em Inglês',
          durationMinutes: 40,
          learnContent:
            'Ler em inglês sobre temas que você já estuda em português (como moda na Vogue/BoF ou fotografia na Magnum Photos) é um atalho poderoso porque você já conhece o contexto!\n\nTécnica de leitura fluida: leia um parágrafo inteiro SEM parar no dicionário; sublinhe apenas a palavra que bloqueou o entendimento geral. Depois, tente escrever um resumo de 2 linhas em inglês com suas próprias palavras — essa ponte ativa multiplica a retenção.',
          observePrompt:
            'Abra um artigo curto da Vogue, Dazed ou BBC Learning English hoje e resuma a ideia principal em 2 frases em inglês.',
          resources: [],
          exercises: [
            {
              id: 'ex-en-lei-1',
              kind: 'aberta',
              prompt: 'Escreva um pequeno registro de 2 ou 3 frases em inglês sobre como está sendo o seu dia hoje.',
            },
          ],
          personalNotes: '',
          completed: false,
          mastery: 'para_revisar',
        },
        {
          id: 'les-en-cultura',
          title: 'Cultura Pop em Inglês: Metáforas, Humor e Nuances em Letras e Séries',
          durationMinutes: 40,
          learnContent:
            'Muitas vezes entendemos todas as palavras isoladas de uma letra de música ou piada de série, mas o sentido real está na metáfora ou no trocadilho cultural.\n\nAo estudar uma música (por exemplo, de Taylor Swift ou Sabrina Carpenter) ou diálogo de série, pergunte: (1) Há alguma expressão idiomática escondida? (ex.: "out of the woods" = fora de perigo; "read between the lines" = ler nas entrelinhas); (2) O tom é sincero, nostálgico ou irônico? Essa atenção afina tanto o inglês quanto a leitura cultural.',
          observePrompt:
            'Escolha um verso em inglês que você gosta muito e anote no Caderno de Observações o sentido literal vs. o sentido poético/figurado.',
          resources: [],
          exercises: [
            {
              id: 'ex-en-cul-1',
              kind: 'aberta',
              prompt: 'Anote uma expressão idiomática ou verso em inglês de uma música/série que você admira e explique o que ele significa em contexto.',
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
