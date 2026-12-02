import type { Discipline } from '../../types/journal'

export const HISTORIA_DISCIPLINE: Discipline = {
  id: 'historia-geral',
  name: 'História Geral',
  subtitle: 'Trilha cronológica da Pré-História ao mundo contemporâneo, Brasil e Europa',
  description:
    'Compreenda processos históricos sem decorar datas soltas: Pré-História, Antiguidade (Egito, Mesopotâmia, Grécia, Roma), Idade Média, Renascimento, Expansões, Iluminismo, Revoluções, Brasil, Guerras Mundiais e Guerra Fria.',
  accentColor: '#9A7079',
  category: 'historia',
  tags: ['Antiguidade', 'Idade Média', 'Renascimento', 'Brasil', 'Guerras Mundiais', 'Guerra Fria'],
  generalNotes: '',
  booksAndReferences: [
    {
      id: 'ref-hist-1',
      title: 'A Era dos Extremos — Eric Hobsbawm',
      kind: 'livro',
      note: 'Síntese clássica sobre o século XX (1914–1991), sob perspectiva marxista.',
    },
    {
      id: 'ref-hist-2',
      title: 'História do Brasil — Boris Fausto',
      kind: 'livro',
      note: 'Referência rigorosa e acessível sobre a formação histórica brasileira.',
    },
    {
      id: 'ref-hist-3',
      title: 'World History Encyclopedia',
      kind: 'site',
      url: 'https://www.worldhistory.org',
      note: 'Artigos revisados, mapas e linhas do tempo históricas.',
    },
  ],
  modules: [
    {
      id: 'mod-hist-1',
      title: 'Módulo 1 · Pré-História e Antiguidade (Egito, Mesopotâmia, Grécia e Roma)',
      description: 'Revolução Neolítica, surgimento da escrita, civilizações fluviais e mundo greco-romano.',
      lessons: [
        {
          id: 'les-hist-1',
          title: 'Pré-História, Mesopotâmia, Egito e Fontes Históricas',
          durationMinutes: 45,
          learnContent:
            'A passagem do Paleolítico para o Neolítico (c. 10.000 a.C.) introduziu agricultura, domesticação de animais e sedentarização. Nas bacias férteis dos rios Tigre e Eufrates (Mesopotâmia) e do rio Nilo (Egito), formaram-se cidades-Estado, templos, códigos legais (como o de Hamurabi) e os primeiros sistemas de escrita (cuneiforme e hieróglifos).\n\nAo estudar História, distinguimos fontes primárias (vestígios arqueológicos, inscrições, cartas e documentos da época) de fontes secundárias (estudos produzidos posteriormente por historiadores).',
          factsVsInterpretations:
            'Fato arqueológico: a escrita cuneiforme surgiu ligada à contabilidade de grãos e impostos. Debate historiográfico: o termo "Pré-História" é hoje matizado porque povos ágrafos também possuem história e memória.',
          observePrompt:
            'Observe como a geografia dos grandes rios moldou cidades antigas — compare com mapas no Atlas da Biblioteca Bíblica (Crescente Fértil).',
          resources: [
            { id: 'res-h1', title: 'World History Encyclopedia', kind: 'site', url: 'https://www.worldhistory.org' },
          ],
          exercises: [
            {
              id: 'ex-h1-1',
              kind: 'multipla_escolha',
              prompt: 'Qual exemplo representa uma fonte histórica primária?',
              options: [
                'Um livro didático atual sobre o Egito Antigo.',
                'Uma carta pessoal ou inscrição em pedra produzida no período investigado.',
                'Um resumo feito hoje na internet.',
              ],
              correctOptionIndex: 1,
              explanation: 'Fontes primárias são documentos ou objetos produzidos diretamente na época estudada.',
            },
          ],
          personalNotes: '',
          completed: false,
          mastery: 'em_andamento',
        },
        {
          id: 'les-hist-grecia-roma',
          title: 'Grécia Antiga e Império Romano: Pólis, Direito e Mediterrâneo',
          durationMinutes: 45,
          learnContent:
            'Na Grécia Antiga, as cidades-Estado (pólis) como Atenas e Esparta desenvolveram modelos políticos contrastantes. Em Atenas, a democracia direta inaugurou o debate público na ágora, embora excluísse mulheres, estrangeiros (metecos) e escravizados. Filosofia, tragédia, comédia e escultura moldaram o imaginário ocidental.\n\nRoma evoluiu de monarquia a república e depois a império (a partir de Augusto, em 27 a.C.), conectando o Mediterrâneo por estradas, aquedutos, direito escrito e administração imperial — o cenário histórico exato do século I d.C. no Novo Testamento.',
          observePrompt:
            'Repare em edifícios públicos, colunas ou termos políticos do cotidiano ("senado", "república", "cidadania") herdados diretamente de Grécia e Roma.',
          resources: [],
          exercises: [
            {
              id: 'ex-h-gr-1',
              kind: 'proprias_palavras',
              prompt: 'Por que a democracia ateniense antiga era diferente das democracias modernas em termos de participação?',
            },
          ],
          personalNotes: '',
          completed: false,
          mastery: 'para_revisar',
        },
      ],
    },
    {
      id: 'mod-hist-2',
      title: 'Módulo 2 · Idade Média, Renascimento, Expansões e Brasil',
      description: 'Do feudalismo e universidades medievais às navegações, colonização do Brasil, Iluminismo e Revoluções.',
      lessons: [
        {
          id: 'les-hist-media-ren',
          title: 'Idade Média, Renascimento e Expansões Marítimas',
          durationMinutes: 45,
          learnContent:
            'Longe do estereótipo simplista de "idade das trevas", a Idade Média (séc. V–XV) viu o surgimento das universidades europeias, da arquitetura gótica, do florescimento científico no mundo islâmico medieval e do renascimento urbano e comercial.\n\nNos séculos XIV–XVI, o Renascimento valorizou o humanismo, a perspectiva na arte e a observação empírica, coincidindo com a prensa de Gutenberg (c. 1450) e as expansões marítimas lideradas por Portugal e Espanha — que conectaram Europa, África e Américas em uma rede comercial marcada pela colonização e pelo tráfico atlântico de pessoas escravizadas.',
          factsVsInterpretations:
            'Debate historiográfico: o rótulo "Idade das Trevas" foi criado por humanistas renascentistas e iluministas para exaltar sua própria época; historiadores modernos rejeitam essa caricatura.',
          observePrompt:
            'Ao olhar pinturas renascentistas (ex.: no acervo online do MASP), observe o uso da perspectiva linear — a mesma lógica de linhas-guia usada hoje na fotografia.',
          resources: [],
          exercises: [
            {
              id: 'ex-h-mr-1',
              kind: 'aberta',
              prompt: 'Como a invenção da prensa de tipos móveis mudou a circulação de conhecimento, literatura e traduções bíblicas?',
            },
          ],
          personalNotes: '',
          completed: false,
          mastery: 'para_revisar',
        },
        {
          id: 'les-hist-brasil-rev',
          title: 'Iluminismo, Revoluções Modernas e Formação do Brasil',
          durationMinutes: 50,
          learnContent:
            'Nos séculos XVII–XVIII, o Iluminismo defendeu razão crítica, divisão de poderes e direitos civis, influenciando a Independência dos EUA (1776), a Revolução Francesa (1789) e movimentos emancipatórios na América Latina — paralelamente à Revolução Industrial iniciada na Inglaterra.\n\nNo Brasil, três séculos de economia colonial baseada em açúcar, mineração e trabalho escravizado indígena e africano deram lugar à transferência da corte portuguesa (1808), Independência (1822), Império (com abolição tardia em 1888) e Proclamação da República (1889).',
          observePrompt:
            'Pense em como a abolição tardia da escravidão no Brasil (1888) sem políticas de integração ajuda a explicar desigualdades estruturais visíveis até hoje.',
          resources: [
            { id: 'res-h2', title: 'Arquivo Nacional do Brasil', kind: 'site', url: 'https://www.gov.br/arquivonacional' },
          ],
          exercises: [
            {
              id: 'ex-h-br-1',
              kind: 'proprias_palavras',
              prompt: 'Conecte em poucas linhas a vinda da família real em 1808 com o processo de independência do Brasil em 1822.',
            },
          ],
          personalNotes: '',
          completed: false,
          mastery: 'para_revisar',
        },
      ],
    },
    {
      id: 'mod-hist-3',
      title: 'Módulo 3 · Imperialismo, Guerras Mundiais, Guerra Fria e Século XXI',
      description: 'Os grandes conflitos e transformações políticas e culturais do século XX até a contemporaneidade.',
      lessons: [
        {
          id: 'les-hist-2',
          title: 'Imperialismo, Primeira e Segunda Guerras Mundiais',
          durationMinutes: 50,
          learnContent:
            'No final do século XIX, o Imperialismo europeu partilhou grande parte da África e da Ásia, acirrando nacionalismos e alianças militares que explodiram na Primeira Guerra Mundial (1914–1918), com guerras de trincheiras e o colapso de quatro impérios.\n\nA instabilidade pós-guerra, a crise de 1929 e a ascensão de regimes totalitários (fascismo na Itália, nazismo na Alemanha, stalinismo na URSS) levaram à Segunda Guerra Mundial (1939–1945) — o conflito mais letal da história, marcado pelo Holocausto, pelas bombas atômicas em Hiroshima e Nagasaki e pela reconstrução da ordem global.',
          observePrompt:
            'Veja no Mapa de Conexões o nó "Segunda Guerra Mundial" para conectar história, geopolítica (ONU), moda (racionamento e New Look) e fotojornalismo.',
          resources: [],
          exercises: [
            {
              id: 'ex-h2-1',
              kind: 'proprias_palavras',
              prompt: 'Por que historiadores costumam ver a Primeira e a Segunda Guerras Mundiais como capítulos profundamente interligados?',
            },
          ],
          personalNotes: '',
          completed: false,
          mastery: 'para_revisar',
        },
        {
          id: 'les-hist-gf',
          title: 'Guerra Fria, Brasil Contemporâneo e Mundo Pós-1991',
          durationMinutes: 45,
          learnContent:
            'Entre 1947 e 1991, Estados Unidos e União Soviética protagonizaram a Guerra Fria: disputa ideológica, econômica, tecnológica (corrida espacial) e conflitos indiretos (Coreia, Vietnã, América Latina). Na América Latina e no Brasil, esse contexto esteve ligado à instalação de ditaduras militares (no Brasil, de 1964 a 1985), seguidas pela redemocratização e Constituição de 1988.\n\nCom a queda do Muro de Berlim (1989) e o fim da URSS (1991), aceleraram-se a globalização, a revolução digital e a emergência de novas potências como a China.',
          observePrompt:
            'Explore os anos 1960 e 2000 na Linha do Tempo Interativa para ver música, moda e política em paralelo.',
          resources: [],
          exercises: [
            {
              id: 'ex-h-gf-1',
              kind: 'aberta',
              prompt: 'Quais marcas da Guerra Fria (instituições, tecnologias ou debates culturais) ainda estão presentes no mundo atual?',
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

export const GEOPOLITICA_DISCIPLINE: Discipline = {
  id: 'geopolitica',
  name: 'Geopolítica',
  subtitle: 'Estados, fronteiras, ONU/OTAN, potências globais, regiões e análise crítica de notícias',
  description:
    'Entenda como poder, geografia, economia e diplomacia operam no mundo atual — América Latina, Europa, Oriente Médio, EUA, China e Rússia — diferenciando sempre fatos, interpretações e opiniões.',
  accentColor: '#3E6053',
  category: 'geopolitica',
  tags: ['ONU', 'OTAN', 'Potências Globais', 'Oriente Médio', 'América Latina', 'Atualidades'],
  generalNotes: '',
  booksAndReferences: [
    {
      id: 'ref-geo-1',
      title: 'Prisioneiros da Geografia — Tim Marshall',
      kind: 'livro',
      note: 'Introdução clara sobre geografia e estratégia (ler com senso crítico para não cair em determinismo geográfico).',
    },
    {
      id: 'ref-geo-2',
      title: 'Nações Unidas Brasil (ONU)',
      kind: 'site',
      url: 'https://brasil.un.org',
    },
  ],
  modules: [
    {
      id: 'mod-geo-1',
      title: 'Módulo 1 · Estados, Fronteiras, ONU, OTAN e Sistemas Políticos',
      description: 'Vocabulário essencial para ler o tabuleiro internacional com clareza.',
      lessons: [
        {
          id: 'les-geo-1',
          title: 'Estado, Nação, Fronteiras, ONU e OTAN',
          durationMinutes: 45,
          learnContent:
            'Em Geopolítica, "Estado" é a estrutura político-jurídica soberana com território e governo; "nação" é a comunidade unida por história, cultura ou língua. Fronteiras são construções históricas e políticas — não apenas linhas naturais.\n\nNo pós-1945 nasceram grandes organizações internacionais: a ONU (1945), fórum multilateral global cujo Conselho de Segurança tem cinco membros permanentes com poder de veto (EUA, Reino Unido, França, Rússia e China); a OTAN (1949), aliança militar defensiva liderada pelos EUA e países europeus/Canadá; além de blocos econômicos como a União Europeia e o Mercosul.',
          factsVsInterpretations:
            'Fato: a Carta da ONU foi assinada em 1945 e o Tratado do Atlântico Norte (OTAN) em 1949. Interpretação: analistas debatem continuamente como reformar o Conselho de Segurança para refletir o peso atual de países do Sul Global.',
          observePrompt:
            'Ao ler uma manchete internacional, verifique se a instituição citada é multilateral (como ONU/OMC) ou regional/militar (como OTAN/UE).',
          resources: [
            { id: 'res-g1', title: 'ONU Brasil', kind: 'site', url: 'https://brasil.un.org' },
          ],
          exercises: [
            {
              id: 'ex-g1-1',
              kind: 'multipla_escolha',
              prompt: 'Qual a diferença principal entre a ONU e a OTAN?',
              options: [
                'A ONU é uma organização multilateral global (1945); a OTAN é uma aliança militar defensiva (1949).',
                'Ambas são acordos comerciais exclusivos da América do Sul.',
                'A OTAN substituiu a ONU em 1991.',
              ],
              correctOptionIndex: 0,
              explanation: 'A ONU reúne quase todos os Estados do planeta; a OTAN é uma aliança de defesa coletiva regional.',
            },
          ],
          personalNotes: '',
          completed: false,
          mastery: 'em_andamento',
        },
        {
          id: 'les-geo-potencias',
          title: 'Potências Globais (EUA, China, Rússia) e Economia Mundial',
          durationMinutes: 45,
          learnContent:
            'O século XXI combina poder militar tradicional com poder econômico, energético, tecnológico (semicondutores, cabos submarinos, inteligência artificial) e cultural ("soft power").\n\n• Estados Unidos: maior economia em valor nominal, peso do dólar, liderança tecnológica e alianças militares globais.\n• China: segunda maior economia do mundo, centro industrial e comercial global, expansão de infraestrutura (Iniciativa Cinturão e Rota) e disputa tecnológica.\n• Rússia: vasto território euro-asiático, grande peso em energia/recursos naturais e arsenal nuclear, buscando manter influência em seu entorno estratégico.',
          factsVsInterpretations:
            'Fato: EUA e China são hoje as duas maiores economias do mundo e parceiros comerciais profundamente interdependentes apesar das tensões. Interpretação: especialistas divergem sobre o ritmo da chamada "desdolarização" ou multipolaridade.',
          observePrompt:
            'Verifique a origem de 3 produtos que você usa hoje (celular, roupa, café): como as cadeias globais conectam diferentes continentes?',
          resources: [],
          exercises: [
            {
              id: 'ex-g-pot-1',
              kind: 'proprias_palavras',
              prompt: 'O que é "soft power" e como cinema, música e moda participam da projeção internacional de um país?',
            },
          ],
          personalNotes: '',
          completed: false,
          mastery: 'para_revisar',
        },
      ],
    },
    {
      id: 'mod-geo-2',
      title: 'Módulo 2 · Regiões Estratégicas e Leitura Crítica de Atualidades',
      description: 'América Latina, Europa, Oriente Médio e método prático para separar fatos de opiniões.',
      lessons: [
        {
          id: 'les-geo-regioes',
          title: 'América Latina, Europa e Oriente Médio: Chaves de Leitura',
          durationMinutes: 45,
          learnContent:
            '• América Latina: região rica em biodiversidade, alimentos, água doce e minerais estratégicos (como lítio), com democracia jovem e desafios históricos de integração regional e desigualdade.\n• Europa: projeto singular de integração (União Europeia) enfrentando desafios demográficos, transição energética e debates de segurança continental.\n• Oriente Médio: encruzilhada entre África, Ásia e Europa, central tanto para rotas marítimas e energia global quanto pela presença de locais sagrados das três religiões abraâmicas — onde fronteiras traçadas após a Primeira Guerra Mundial ainda ecoam em conflitos contemporâneos.',
          observePrompt:
            'Escolha uma notícia internacional desta semana e faça o exercício em 3 linhas: (1) Fato verificável; (2) Interpretação do veículo; (3) Opinião ou outro ponto de vista possível.',
          resources: [],
          exercises: [
            {
              id: 'ex-g1-2',
              kind: 'aberta',
              prompt: 'Registre uma notícia internacional recente separando claramente: FATO / INTERPRETAÇÃO / OPINIÃO.',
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
