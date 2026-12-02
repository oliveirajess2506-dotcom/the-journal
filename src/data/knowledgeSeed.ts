import type {
  Discipline,
  LanguagesState,
  PopCultureCase,
} from '../types/journal'

export const INITIAL_DISCIPLINES: Discipline[] = [
  {
    id: 'moda-fashion',
    name: 'Moda e Indústria Fashion',
    subtitle: 'História, alta-costura, economia, street style e leitura de imagem',
    description:
      'Da criação da alta-costura em Paris à moda de rua contemporânea: entenda como silhuetas, tecidos, cores e ciclos econômicos traduzem a história e o comportamento humano.',
    accentColor: '#713E4D',
    category: 'moda',
    tags: ['Alta-Costura', 'História da Moda', 'Economia', 'Street Style', 'Figurino'],
    generalNotes: '',
    booksAndReferences: [
      {
        id: 'ref-moda-1',
        title: 'História da Moda — James Laver',
        kind: 'livro',
        note: 'Clássico de referência cronológica sobre vestuário ocidental.',
      },
      {
        id: 'ref-moda-2',
        title: 'O Império do Efêmero — Gilles Lipovetsky',
        kind: 'livro',
        note: 'Reflexão filosófica e sociológica sobre a moda na sociedade moderna.',
      },
      {
        id: 'ref-moda-3',
        title: 'Business of Fashion (BoF)',
        kind: 'site',
        url: 'https://www.businessoffashion.com',
        note: 'Cobertura analítica da economia e indústria global da moda.',
      },
    ],
    modules: [
      {
        id: 'mod-moda-1',
        title: 'Módulo 1 · Fundamentos: Alta-Costura, Prêt-à-Porter e Décadas',
        description:
          'Da institucionalização da Haute Couture por Charles Frederick Worth às grandes transformações de silhueta do século XX.',
        lessons: [
          {
            id: 'les-moda-1',
            title: 'O Nascimento da Alta-Costura e a Passagem ao Prêt-à-Porter',
            durationMinutes: 45,
            learnContent:
              'Em meados do século XIX, o estilista inglês radicado em Paris Charles Frederick Worth (1825–1895) inaugurou o modelo moderno de maison de moda: em vez de apenas executar desejos de clientes, passou a apresentar coleções sazonais assinadas com etiqueta própria. Na França, a designação Haute Couture tornou-se juridicamente protegida e regulada pela Fédération de la Haute Couture et de la Mode, exigindo ateliê em Paris, peças sob medida feitas à mão e número mínimo de artesãos.\n\nNo pós-Segunda Guerra Mundial, especialmente a partir das décadas de 1950 e 1960, o prêt-à-porter ("pronto para vestir") democratizou o design autoral com produção industrial em grade de tamanhos, sem abandonar a assinatura criativa. Casas como Dior (New Look de 1947), Chanel (liberação do corpo nos anos 1920 e retorno nos anos 1950) e Yves Saint Laurent (smoking feminino Le Smoking em 1966) redefiniram o diálogo entre luxo e cotidiano.',
            factsVsInterpretations:
              'Fato histórico: a Chambre Syndicale de la Haute Couture foi fundada em 1868 e estabeleceu critérios oficiais para o título na França. Interpretação sociológica: historiadores debatem até que ponto o New Look de 1947 representou um retorno conservador à feminilidade doméstica ou um alívio estético diante do racionamento de tecidos da guerra.',
            observePrompt:
              'Ao caminhar pela rua ou observar vitrines nesta semana, identifique três detalhes de modelagem que vieram da alfaiataria clássica ou da alta-costura (como lapelas estruturadas, pregas marcadas ou cintura marcada) adaptados para roupas cotidianas.',
            popCultureConnection:
              'Observe como grandes eventos (Met Gala, festivais de cinema e turnês musicais) funcionam como vitrine contemporânea da alta-costura, enquanto o street style traduz rapidamente elementos dessas aparições para o guarda-roupa urbano.',
            resources: [
              {
                id: 'res-m1',
                title: 'Fédération de la Haute Couture et de la Mode (site oficial)',
                kind: 'site',
                url: 'https://www.fhcm.paris/en',
              },
            ],
            exercises: [
              {
                id: 'ex-m1-1',
                kind: 'multipla_escolha',
                prompt:
                  'Qual característica define historicamente a transição inaugurada por Charles Frederick Worth no século XIX?',
                options: [
                  'Produção industrial em massa com tamanhos padronizados P, M e G.',
                  'Criação de coleções autorais sazonais assinadas com etiqueta própria em uma maison.',
                  'Substituição completa dos tecidos naturais por fibras sintéticas.',
                ],
                correctOptionIndex: 1,
                explanation:
                  'Worth transformou o costureiro em criador autoral (couturier), apresentando coleções em modelos vivos e assinando suas peças.',
              },
              {
                id: 'ex-m1-2',
                kind: 'observacao',
                prompt:
                  'Exercício de observação cotidiana: descreva um look que você viu na rua recentemente e aponte qual década do século XX parece ter influenciado sua silhueta.',
              },
            ],
            personalNotes: '',
            completed: false,
            mastery: 'em_andamento',
          },
          {
            id: 'les-moda-2',
            title: 'Economia da Moda, Índice da Bainha e Fashion Weeks',
            durationMinutes: 40,
            learnContent:
              'A moda é simultaneamente expressão cultural e uma cadeia industrial complexa. O calendário oficial das grandes Fashion Weeks (Nova York, Londres, Milão e Paris) organiza o ritmo comercial de compradores, imprensa especializada e cadeias produtivas meses antes das coleções chegarem às lojas.\n\nNa interseção entre moda e economia, tornou-se famosa a hipótese do "Índice da Bainha" (Hemline Index), popularizada na década de 1920 pelo economista George Taylor: segundo a observação informal da época, saias subiriam em períodos de euforia econômica (como os anos 1920) e desceriam em crises (como após 1929). Estudos econômicos posteriores mostram que a hipótese não é uma lei estatística confiável, mas serve como excelente exemplo de como humor social, disponibilidade de materiais e ciclos econômicos influenciam o imaginário estético.',
            factsVsInterpretations:
              'Fato: o conceito de Hemline Index surgiu nos anos 1920 associado a George Taylor. Limite analítico: economistas contemporâneos ressaltam que correlação cultural não equivale a previsão econômica rigorosa.',
            observePrompt:
              'Pesquise ou observe campanhas recentes de grandes marcas: em momentos de incerteza econômica, você nota mais minimalismo/cores neutras ("quiet luxury") ou maximalismo escapista?',
            popCultureConnection:
              'Compare como o figurino de séries e filmes retrata crise econômica versus prosperidade por meio de silhuetas, brilho e cartela de cores.',
            resources: [
              {
                id: 'res-m2',
                title: 'Business of Fashion — Análises da Indústria',
                kind: 'site',
                url: 'https://www.businessoffashion.com',
              },
            ],
            exercises: [
              {
                id: 'ex-m2-1',
                kind: 'proprias_palavras',
                prompt:
                  'Explique com suas próprias palavras por que o Índice da Bainha é útil como curiosidade cultural, mas não deve ser tratado como lei econômica exata.',
              },
            ],
            personalNotes: '',
            completed: false,
            mastery: 'para_revisar',
          },
        ],
      },
      {
        id: 'mod-moda-2',
        title: 'Módulo 2 · Street Style, Tecidos, Cores, Figurino e Sustentabilidade',
        description:
          'Da relação entre passarelas e ruas à psicologia das cores, modelagem, figurino no cinema e impactos socioambientais do consumo.',
        lessons: [
          {
            id: 'les-moda-3',
            title: 'Das Ruas às Passarelas: Street Style, Cores e Sustentabilidade',
            durationMinutes: 45,
            learnContent:
              'Durante décadas, acreditou-se no modelo "trickle-down" (a moda nascia nas elites e descia às ruas). A partir da segunda metade do século XX — com subculturas jovens, punk, hip-hop e o registro fotográfico urbano de nomes como Bill Cunningham em Nova York — ficou evidente o movimento inverso ("bubble-up"): o estilo das ruas frequentemente inspira a alta moda.\n\nAo analisar uma peça, vale observar quatro camadas: (1) fibra e tecido (algodão, linho, lã, seda, viscose, poliéster), (2) caimento e modelagem, (3) cor e estampa — lembrando que o significado das cores varia conforme a cultura e a época, não sendo fixo biologicamente — e (4) ciclo de vida e impacto ambiental, contrapondo fast fashion acelerado à durabilidade, reparo e consumo consciente.',
            factsVsInterpretations:
              'Fato: Bill Cunningham documentou o street style de Nova York por décadas no The New York Times. Atenção conceitual: na psicologia das cores, associações emocionais dependem fortemente do contexto cultural (ex.: o branco remete a casamento no Ocidente moderno, mas a luto em diversas tradições asiáticas).',
            observePrompt:
              'Olhe a etiqueta de composição de 3 peças do seu próprio guarda-roupa e compare o toque, o caimento e a durabilidade entre fibras naturais e sintéticas.',
            popCultureConnection:
              'Observe como figurinistas de cinema e séries constroem a evolução psicológica de um personagem mudando discretamente sua cartela de cores e a textura dos tecidos ao longo da história.',
            resources: [
              {
                id: 'res-m3',
                title: 'Fashion Revolution — Transparência na Moda',
                kind: 'site',
                url: 'https://www.fashionrevolution.org',
              },
            ],
            exercises: [
              {
                id: 'ex-m3-1',
                kind: 'aberta',
                prompt:
                  'Escolha uma peça que você admira em um filme, série ou vitrine: o que o tecido, a silhueta e a cor comunicam sobre quem a veste?',
              },
            ],
            personalNotes: '',
            completed: false,
            mastery: 'para_revisar',
          },
        ],
      },
    ],
  },

  {
    id: 'historia-geral',
    name: 'História Geral',
    subtitle: 'Trilha cronológica da Pré-História ao mundo contemporâneo',
    description:
      'Compreenda processos históricos sem decorar datas soltas: Antiguidade, Idade Média, Renascimento, Revoluções, História do Brasil, Guerras Mundiais e Guerra Fria conectados à cultura.',
    accentColor: '#9A7079',
    category: 'historia',
    tags: ['Antiguidade', 'Renascimento', 'Brasil', 'Guerras Mundiais', 'Guerra Fria'],
    generalNotes: '',
    booksAndReferences: [
      {
        id: 'ref-hist-1',
        title: 'A Era dos Extremos — Eric Hobsbawm',
        kind: 'livro',
        note: 'Síntese clássica sobre o "breve século XX" (1914–1991), sob perspectiva historiográfica marxista.',
      },
      {
        id: 'ref-hist-2',
        title: 'História do Brasil — Boris Fausto',
        kind: 'livro',
        note: 'Referência acessível e rigorosa sobre a formação histórica brasileira.',
      },
    ],
    modules: [
      {
        id: 'mod-hist-1',
        title: 'Módulo 1 · Da Pré-História e Antiguidade ao Renascimento',
        description:
          'Mesopotâmia, Egito, Grécia, Roma, Idade Média, Renascimento e Expansões Marítimas.',
        lessons: [
          {
            id: 'les-hist-1',
            title: 'Crescente Fértil, Antiguidade Clássica e Fontes Históricas',
            durationMinutes: 50,
            learnContent:
              'A passagem do Paleolítico para o Neolítico (Revolução Agrícola, por volta de 10.000 a.C.) possibilitou sedentarização, excedentes alimentares e o surgimento das primeiras cidades na Mesopotâmia (entre os rios Tigre e Eufrates) e no Egito (às margens do Nilo). A invenção da escrita cuneiforme e dos hieróglifos inaugurou registros administrativos, legais e literários.\n\nNo Mediterrâneo, a Grécia Antiga legou conceitos de cidadania na pólis (embora restrita a homens livres), filosofia e teatro; Roma expandiu o direito, a engenharia urbana e uma rede imperial que moldou a Europa e o contexto histórico do Novo Testamento. Ao estudar História, diferenciamos fontes primárias (documentos, vestígios arqueológicos e relatos da época) de fontes secundárias (análises feitas por historiadores posteriores).',
            factsVsInterpretations:
              'Fato arqueológico: a escrita cuneiforme mesopotâmica nasceu associada à contabilidade agrícola e comercial. Interpretação histórica: a própria divisão em "Pré-História" e "História" baseada na escrita é hoje debatida por historiadores, pois povos sem escrita também produzem memória e história.',
            observePrompt:
              'Repare em fachadas, praças ou expressões cotidianas na sua cidade (como "senado", "democracia", "arquitetura neoclássica") que carregam heranças diretas da Grécia e de Roma.',
            popCultureConnection:
              'Compare a representação visual de civilizações antigas no cinema com registros arqueológicos reais — note onde há licença artística em figurinos e cenários.',
            resources: [
              {
                id: 'res-h1',
                title: 'World History Encyclopedia',
                kind: 'site',
                url: 'https://www.worldhistory.org',
              },
            ],
            exercises: [
              {
                id: 'ex-h1-1',
                kind: 'multipla_escolha',
                prompt: 'Qual exemplo representa uma fonte histórica primária?',
                options: [
                  'Um livro didático publicado no século XXI sobre o Império Romano.',
                  'Uma carta pessoal ou inscrição em pedra produzida durante o período estudado.',
                  'Um vídeo-ensaio moderno resumindo o Egito Antigo.',
                ],
                correctOptionIndex: 1,
                explanation:
                  'Fontes primárias são vestígios, documentos ou objetos produzidos diretamente no período histórico investigado.',
              },
            ],
            personalNotes: '',
            completed: false,
            mastery: 'em_andamento',
          },
          {
            id: 'les-hist-2',
            title: 'Renascimento, Iluminismo, Revoluções e Século XX',
            durationMinutes: 50,
            learnContent:
              'Entre os séculos XIV e XVI, o Renascimento valorizou o humanismo, a observação científica e a retomada de referências clássicas, coincidindo com a prensa de Gutenberg e as expansões marítimas europeias que conectaram — com profunda violência colonial — Europa, África e Américas (incluindo a formação do Brasil).\n\nNos séculos XVII e XVIII, o Iluminismo, a Revolução Industrial e a Revolução Francesa transformaram o trabalho, o Estado e a ideia de direitos. No século XIX, o Imperialismo acirrou disputas europeias que desembocaram na Primeira Guerra Mundial (1914–1918), seguida pela crise de 1929, ascensão de regimes totalitários, Segunda Guerra Mundial (1939–1945) e a polarização da Guerra Fria (1947–1991).',
            factsVsInterpretations:
              'Fato: a queda do Muro de Berlim em 1989 e a dissolução da URSS em 1991 encerraram a ordem bipolar da Guerra Fria. Debate historiográfico: diferentes escolas analisam com pesos distintos os fatores econômicos, ideológicos e diplomáticos na eclosão das duas guerras mundiais.',
            observePrompt:
              'Abra a Linha do Tempo Interativa na aba Explorar e compare o que acontecia no Brasil e no mundo na década de 1960.',
            popCultureConnection:
              'Muitas músicas, filmes e estéticas de moda do século XX dialogam diretamente com a Guerra Fria, a corrida espacial e os movimentos civis dos anos 1960.',
            resources: [
              {
                id: 'res-h2',
                title: 'Arquivo Nacional (Brasil)',
                kind: 'site',
                url: 'https://www.gov.br/arquivonacional',
              },
            ],
            exercises: [
              {
                id: 'ex-h2-1',
                kind: 'proprias_palavras',
                prompt:
                  'Por que entender o contexto histórico de uma década ajuda a compreender melhor a moda, o cinema e a música daquele período?',
              },
            ],
            personalNotes: '',
            completed: false,
            mastery: 'para_revisar',
          },
        ],
      },
    ],
  },

  {
    id: 'geopolitica',
    name: 'Geopolítica',
    subtitle: 'Estados, fronteiras, potências globais e leitura crítica de notícias',
    description:
      'Entenda o tabuleiro internacional — ONU, OTAN, potências globais, América Latina, Oriente Médio, Europa e economia mundial — separando sempre fatos, interpretações e opiniões.',
    accentColor: '#3E6053',
    category: 'geopolitica',
    tags: ['ONU', 'OTAN', 'Potências Globais', 'Atualidades', 'Relações Internacionais'],
    generalNotes: '',
    booksAndReferences: [
      {
        id: 'ref-geo-1',
        title: 'Prisioneiros da Geografia — Tim Marshall',
        kind: 'livro',
        note: 'Introdução acessível sobre como relevo, rios e mares influenciam decisões políticas (ler criticamente para evitar determinismo geográfico).',
      },
    ],
    modules: [
      {
        id: 'mod-geo-1',
        title: 'Módulo 1 · Estados, Organizações Internacionais e Leitura de Notícias',
        description:
          'Soberania, fronteiras, ONU, OTAN e método prático para analisar atualidades.',
        lessons: [
          {
            id: 'les-geo-1',
            title: 'Estado, Nação, ONU, OTAN e Análise Crítica de Atualidades',
            durationMinutes: 45,
            learnContent:
              'Em Geopolítica, "Estado" designa a estrutura político-jurídica soberana sobre um território delimitado; "nação" refere-se a um grupo unido por laços históricos, linguísticos ou culturais. Nem todo Estado possui uma única nação, e há nações sem Estado próprio — origem de muitas tensões fronteiriças.\n\nApós a Segunda Guerra Mundial, a ONU (1945) foi criada como fórum multilateral para paz, diplomacia e cooperação; seu Conselho de Segurança conta com cinco membros permanentes com poder de veto (EUA, Reino Unido, França, Rússia e China). Já a OTAN (1949) é uma aliança militar defensiva originalmente voltada à contenção soviética na Guerra Fria. Na leitura de notícias sobre EUA, China, Rússia, Europa, Oriente Médio e América Latina, pratique sempre o tripé: (1) Fato verificável, (2) Interpretação analítica e (3) Opinião editorial.',
            factsVsInterpretations:
              'Fato: a Carta das Nações Unidas foi assinada em 1945 em São Francisco. Interpretação: analistas divergem sobre se o sistema internacional atual caminha para multipolaridade estável ou para nova bipolaridade tecnológica entre EUA e China.',
            observePrompt:
              'Escolha uma notícia internacional desta semana e divida-a em três linhas no seu caderno: 1) O que aconteceu de fato; 2) Qual interpretação o veículo deu; 3) Qual outro ponto de vista existe sobre o mesmo evento.',
            popCultureConnection:
              'Cinema, streaming e redes sociais também operam como "soft power" (poder brando), projetando valores culturais de países ao redor do mundo.',
            resources: [
              {
                id: 'res-g1',
                title: 'Nações Unidas Brasil (ONU)',
                kind: 'site',
                url: 'https://brasil.un.org',
              },
            ],
            exercises: [
              {
                id: 'ex-g1-1',
                kind: 'multipla_escolha',
                prompt: 'Qual a diferença principal entre a ONU e a OTAN?',
                options: [
                  'A ONU é uma organização multilateral global criada em 1945; a OTAN é uma aliança militar defensiva criada em 1949.',
                  'Ambas são alianças exclusivamente econômicas da América Latina.',
                  'A OTAN substituiu a ONU após o fim da Guerra Fria.',
                ],
                correctOptionIndex: 0,
                explanation:
                  'A ONU reúne quase todos os Estados do mundo para diplomacia e cooperação; a OTAN é uma aliança militar regional de defesa coletiva.',
              },
              {
                id: 'ex-g1-2',
                kind: 'aberta',
                prompt:
                  'Registre uma notícia recente de atualidades e separe em sua resposta: FATO / INTERPRETAÇÃO / OPINIÃO.',
              },
            ],
            personalNotes: '',
            completed: false,
            mastery: 'para_revisar',
          },
        ],
      },
    ],
  },

  {
    id: 'fotografia',
    name: 'Fotografia',
    subtitle: 'Do triângulo de exposição ao retrato, moda, editorial e direção de arte',
    description:
      'Formação visual do básico ao avançado: história da fotografia, luz natural e artificial, composição, retratos, moda, eventos, edição e estudo de grandes fotógrafos.',
    accentColor: '#37312F',
    category: 'fotografia',
    tags: ['Exposição', 'Composição', 'Iluminação', 'Editorial', 'Retratos'],
    generalNotes: '',
    booksAndReferences: [
      {
        id: 'ref-foto-1',
        title: 'Sobre Fotografia — Susan Sontag',
        kind: 'livro',
        note: 'Ensaios fundamentais sobre o papel cultural, ético e estético das imagens fotográficas.',
      },
      {
        id: 'ref-foto-2',
        title: 'A Câmara Clara — Roland Barthes',
        kind: 'livro',
        note: 'Reflexão poética e semiótica sobre fotografia, memória (studium e punctum).',
      },
      {
        id: 'ref-foto-3',
        title: 'Magnum Photos Archive',
        kind: 'site',
        url: 'https://www.magnumphotos.com',
        note: 'Acervo de fotojornalismo e fotografia autoral de referência mundial.',
      },
    ],
    modules: [
      {
        id: 'mod-foto-1',
        title: 'Módulo 1 · História, Triângulo de Exposição e Composição',
        description:
          'ISO, abertura, velocidade do obturador, foco e leitura de luz com qualquer câmera ou celular.',
        lessons: [
          {
            id: 'les-foto-1',
            title: 'O Triângulo da Exposição: Abertura, Velocidade e ISO',
            durationMinutes: 45,
            learnContent:
              'Fotografar significa literalmente "escrever com a luz". Toda exposição depende do equilíbrio entre três variáveis:\n\n1. Abertura do diafragma (f/1.8, f/4, f/11): controla quanto de luz entra pela lente e a profundidade de campo. Números f menores (como f/1.8) criam fundo mais desfocado (ótimo para retratos); números maiores (f/8–f/11) mantêm mais planos em foco.\n2. Velocidade do obturador (1/1000s, 1/60s, 1s): define por quanto tempo o sensor recebe luz. Velocidades rápidas congelam movimento; velocidades lentas criam rastro de movimento.\n3. ISO (100, 400, 3200): ajusta a sensibilidade do sensor à luz. ISO baixo entrega imagem mais limpa; ISO muito alto aumenta o ruído/granulação.',
            factsVsInterpretations:
              'Princípio técnico objetivo: dobrar o tempo de exposição ou abrir 1 ponto de diafragma dobra a quantidade de luz captada (1 EV / stop). Escolha estética: usar granulação proposital ou leve desfoque de movimento pode enriquecer a narrativa em editoriais.',
            observePrompt:
              'Prática imediata com celular ou câmera: fotografe o mesmo objeto perto de uma janela em três ângulos diferentes em relação à luz (luz frontal, luz lateral a 45° e contraluz) e compare volume e textura.',
            popCultureConnection:
              'Observe capas de álbuns e editoriais de moda: repare como luz dura cria drama e contraste gráfico, enquanto luz difusa de janela suaviza a pele e cria intimidade.',
            resources: [
              {
                id: 'res-f1',
                title: 'Instituto Moreira Salles (IMS) — Acervo Fotográfico',
                kind: 'site',
                url: 'https://ims.com.br',
              },
            ],
            exercises: [
              {
                id: 'ex-f1-1',
                kind: 'multipla_escolha',
                prompt:
                  'Para fotografar um retrato com fundo suavemente desfocado, qual ajuste ajuda mais?',
                options: [
                  'Usar uma abertura maior (número f menor, como f/1.8 ou f/2.8) e afastar o sujeito do fundo.',
                  'Fechar o diafragma para f/16 com grande angular.',
                  'Aumentar o ISO ao máximo sob sol forte.',
                ],
                correctOptionIndex: 0,
                explanation:
                  'Aberturas amplas (f menor) reduzem a profundidade de campo, destacando o retratado em relação ao fundo.',
              },
              {
                id: 'ex-f1-2',
                kind: 'observacao',
                prompt:
                  'Descreva qual iluminação (frontal, lateral ou contraluz) funcionou melhor na sua foto prática perto da janela e por quê.',
              },
            ],
            personalNotes: '',
            completed: false,
            mastery: 'em_andamento',
          },
          {
            id: 'les-foto-2',
            title: 'Fotografia Editorial, Retrato, Direção de Poses e Grandes Mestres',
            durationMinutes: 45,
            learnContent:
              'Diferente de uma foto meramente documental, a fotografia editorial conta uma história atmosférica por meio de direção de arte, paleta de cores, enquadramento, escolha de locação e gestual. Grandes nomes moldaram esse olhar: Richard Avedon trouxe movimento e expressividade ao retrato de estúdio; Irving Penn explorou rigor geométrico e minimalismo; Annie Leibovitz construiu retratos narrativos teatrais; Sebastião Salgado consagrou o preto e branco documental de grande impacto humanístico.\n\nNa direção de poses para retratos ou eventos, evite rigidez: dê pequenas ações ("olhe para a luz da janela", "ajuste a manga", "respire e relaxe os ombros") em vez de comandos artificiais.',
            factsVsInterpretations:
              'Fato histórico: o daguerreótipo foi anunciado publicamente em 1839 na França, marcando um ponto de virada na popularização da fotografia.',
            observePrompt:
              'Escolha uma foto de revista de moda ou capa de álbum e identifique: 1) De onde vem a luz principal? 2) Onde está o ponto de foco? 3) Quais três cores dominam o quadro?',
            popCultureConnection:
              'Analise como ensaios fotográficos de artistas pop (como sessões de estúdio e capas de discos) constroem toda a estética visual de uma era musical.',
            resources: [
              {
                id: 'res-f2',
                title: 'Magnum Photos — Learn & Archives',
                kind: 'site',
                url: 'https://www.magnumphotos.com',
              },
            ],
            exercises: [
              {
                id: 'ex-f2-1',
                kind: 'aberta',
                prompt:
                  'Crie um mini-roteiro para um ensaio fotográfico autoral em casa usando apenas luz natural de janela: qual objeto ou pessoa, qual paleta e qual sensação deseja transmitir?',
              },
            ],
            personalNotes: '',
            completed: false,
            mastery: 'para_revisar',
          },
        ],
      },
    ],
  },

  {
    id: 'comunicacao-cultura',
    name: 'Comunicação, Publicidade e Cultura',
    subtitle: 'História da publicidade, semiótica, audiovisual, marcas e leitura crítica',
    description:
      'Abordagem cultural, histórica, criativa e crítica da Comunicação e Publicidade — sem foco comercial ou pressão de vendas. Semiótica, storytelling, cinema, TV, marcas e cultura de consumo.',
    accentColor: '#8A5A66',
    category: 'comunicacao',
    tags: ['Semiótica', 'Storytelling', 'Direção de Arte', 'Cultura de Consumo', 'Branding'],
    generalNotes: '',
    booksAndReferences: [
      {
        id: 'ref-com-1',
        title: 'Mitologias — Roland Barthes',
        kind: 'livro',
        note: 'Análise clássica e afiada de como anúncios, imagens e objetos cotidianos criam mitos culturais.',
      },
      {
        id: 'ref-com-2',
        title: 'Modos de Ver — John Berger',
        kind: 'livro',
        note: 'Clássico essencial sobre pintura, fotografia, publicidade e como aprendemos a enxergar imagens.',
      },
    ],
    modules: [
      {
        id: 'mod-com-1',
        title: 'Módulo 1 · História da Publicidade, Semiótica e Cultura de Consumo',
        description:
          'Do rádio e televisão à internet: signos, símbolos, representação social e identidade de marca.',
        lessons: [
          {
            id: 'les-com-1',
            title: 'Semiótica no Cotidiano: Como Imagens e Campanhas Produzem Sentido',
            durationMinutes: 45,
            learnContent:
              'A publicidade não apenas informa características técnicas de um produto: historicamente — dos cartazes litográficos da Belle Époque ao rádio, televisão, cinema e redes digitais — ela se tornou uma das maiores produtoras de imaginário visual e simbólico da cultura contemporânea.\n\nA Semiótica estuda como signos produzem significados. Na leitura crítica de qualquer anúncio, clipe ou embalagem, separamos dois níveis (segundo Roland Barthes): a denotação (o que está literalmente na imagem: uma mesa, um frasco, uma pessoa) e a conotação (os valores culturais sugeridos: nostalgia, sofisticação, pertencimento, liberdade). Entender esses mecanismos aguça o olhar criativo e fortalece a autonomia crítica diante do consumismo.',
            factsVsInterpretations:
              'Conceito teórico: os termos denotação e conotação aplicados à cultura visual popularizaram-se com Roland Barthes nos anos 1950–1960. Análise crítica: a mesma campanha pode ser recebida de formas distintas por diferentes públicos e gerações.',
            observePrompt:
              'Escolha uma propaganda de TV, outdoor ou anúncio digital que chamou sua atenção nesta semana e anote: o que ela mostra literalmente (denotação) e qual estilo de vida ou emoção está vendendo simbolicamente (conotação)?',
            popCultureConnection:
              'Observe como grandes artistas e marcas constroem identidade visual consistente usando tipografia, paleta de cores e códigos narrativos reconhecíveis sem precisar dizer tudo em palavras.',
            resources: [
              {
                id: 'res-c1',
                title: 'John Berger — Ways of Seeing (referência bibliográfica)',
                kind: 'livro',
                note: 'Também originou a premiada série documental da BBC (1972).',
              },
            ],
            exercises: [
              {
                id: 'ex-c1-1',
                kind: 'multipla_escolha',
                prompt:
                  'Ao analisar um anúncio de perfume que mostra o pôr do sol em Paris, qual afirmação descreve a CONOTAÇÃO?',
                options: [
                  'Há um frasco de vidro sobre uma sacada de pedra.',
                  'A cena sugere romance, sofisticação europeia e nostalgia.',
                  'O vídeo dura 30 segundos em formato horizontal.',
                ],
                correctOptionIndex: 1,
                explanation:
                  'Denotação descreve o literal; conotação interpreta os valores culturais e emocionais evocados pelos signos.',
              },
              {
                id: 'ex-c1-2',
                kind: 'proprias_palavras',
                prompt:
                  'Como o estudo crítico da publicidade ajuda a enxergar a cultura de consumo com mais liberdade e menos impulsividade?',
              },
            ],
            personalNotes: '',
            completed: false,
            mastery: 'em_andamento',
          },
        ],
      },
    ],
  },

  {
    id: 'frances',
    name: 'Francês',
    subtitle: 'Do zero à imersão cultural: pronúncia, vocabulário, diálogos e cotidiano',
    description:
      'Ambiente dedicado para aprender francês gradualmente desde o nível iniciante — conectando gramática essencial, audição, pronúncia, moda, cinema e cultura francófona.',
    accentColor: '#713E4D',
    category: 'idiomas',
    isLanguage: 'fr',
    tags: ['Iniciante A0/A1', 'Pronúncia', 'Vocabulário', 'Cultura Francesa'],
    generalNotes: '',
    booksAndReferences: [
      {
        id: 'ref-fr-1',
        title: 'TV5MONDE — Apprendre le français',
        kind: 'site',
        url: 'https://apprendre.tv5monde.com',
        note: 'Plataforma pública gratuita excelente para listening e cultura francófona por níveis (A1 a B2).',
      },
      {
        id: 'ref-fr-2',
        title: 'RFI Savoirs — Journal en français facile',
        kind: 'site',
        url: 'https://francaisfacile.rfi.fr',
        note: 'Noticiário diário em francês lento com transcrição gratuita.',
      },
    ],
    modules: [
      {
        id: 'mod-fr-1',
        title: 'Módulo 1 · Primeiros Passos: Sons, Cumprimentos e Apresentação',
        description:
          'Sem pressa e do zero: artigos, verbo être/avoir, saudações e pronúncia essencial.',
        lessons: [
          {
            id: 'les-fr-1',
            title: 'Saudações, Polidez e Primeiros Sons do Francês',
            durationMinutes: 35,
            learnContent:
              'No francês cotidiano, a polidez abre todas as portas: dizer "Bonjour" ao entrar em qualquer espaço é uma regra cultural fundamental. Alguns padrões de pronúncia ajudam logo no início:\n\n• "ou" soa como nosso "u" (Bonjour → bon-jur).\n• "au" / "eau" soam como "ô" (beaucoup → bô-cu; château → xa-tô).\n• Consoantes finais (s, t, d, x, p) geralmente são mudas (ex.: Paris → pa-ri; salut → sa-lu).\n• "Je m’appelle..." (Eu me chamo...), "Enchanté(e)" (Prazer), "Merci beaucoup" (Muito obrigada), "S’il vous plaît" (Por favor — formal).',
            observePrompt:
              'Use o Estúdio de Idiomas abaixo para ouvir a pronúncia de cada expressão e repita em voz alta 3 vezes. Depois anote 3 palavras francesas usadas na moda ou gastronomia brasileira (ex.: atelier, prêt-à-porter, croissant).',
            popCultureConnection:
              'Preste atenção em músicas francófonas contemporâneas ou diálogos curtos em filmes franceses com legenda em francês para reconhecer "bonjour", "merci" e "c’est...".',
            resources: [
              {
                id: 'res-fr1',
                title: 'TV5MONDE — Nível A1 Iniciante',
                kind: 'site',
                url: 'https://apprendre.tv5monde.com',
              },
            ],
            exercises: [
              {
                id: 'ex-fr1-1',
                kind: 'multipla_escolha',
                prompt: 'Qual é a forma natural de dizer "Boa noite" ao encontrar alguém no início da noite em francês?',
                options: ['Bonjour', 'Bonsoir', 'Au revoir'],
                correctOptionIndex: 1,
                explanation:
                  '"Bonsoir" é usado ao chegar ou cumprimentar alguém no fim da tarde/noite; "Bonne nuit" é usado ao ir dormir.',
              },
              {
                id: 'ex-fr1-2',
                kind: 'aberta',
                prompt:
                  'Escreva uma apresentação curta de 3 frases em francês sobre você (nome, cidade e algo de que gosta usando "J’aime...").',
              },
            ],
            personalNotes: '',
            completed: false,
            mastery: 'em_andamento',
          },
        ],
      },
    ],
  },

  {
    id: 'ingles',
    name: 'Inglês',
    subtitle: 'Listening, vocabulário vivo, séries, músicas e expressão cotidiana',
    description:
      'Construa segurança no inglês passo a passo: gramática prática, expressões reais de séries e músicas, leitura e criação de diálogos sem pressa.',
    accentColor: '#5B4B58',
    category: 'idiomas',
    isLanguage: 'en',
    tags: ['Listening', 'Vocabulário', 'Séries & Músicas', 'Conversação'],
    generalNotes: '',
    booksAndReferences: [
      {
        id: 'ref-en-1',
        title: 'BBC Learning English',
        kind: 'site',
        url: 'https://www.bbc.co.uk/learningenglish',
        note: 'Aulas gratuitas, áudios curtos (6 Minute English) e vocabulário por nível.',
      },
      {
        id: 'ref-en-2',
        title: 'Cambridge Dictionary Online',
        kind: 'site',
        url: 'https://dictionary.cambridge.org',
        note: 'Definições claras com pronúncia britânica e americana.',
      },
    ],
    modules: [
      {
        id: 'mod-en-1',
        title: 'Módulo 1 · Listening Ativo com Séries, Músicas e Expressões Reais',
        description:
          'Como transformar 20 minutos de música ou série em aprendizado real de vocabulário e ritmo.',
        lessons: [
          {
            id: 'les-en-1',
            title: 'Técnica dos 3 Passos para Estudar com Músicas e Séries',
            durationMinutes: 30,
            learnContent:
              'Para aprender inglês com cultura pop sem ficar apenas passiva diante da legenda, use uma rotina leve de 20 minutos:\n\n1. Escolha apenas 1 cena curta (2–3 min) ou 1 estrofe de música que você já ama.\n2. Ouça primeiro com legenda em inglês (ou lendo a letra) e pesque no máximo 3 a 5 expressões novas — blocos inteiros ("chunks"), não só palavras isoladas (ex.: "figure out" = descobrir/entender; "catch up" = colocar o papo em dia; "it turns out" = acontece que).\n3. Crie uma frase sua com cada expressão no Estúdio de Idiomas abaixo.',
            observePrompt:
              'Escolha uma música em inglês que você ouviu esta semana e registre 3 expressões reais no seu vocabulário de Inglês.',
            popCultureConnection:
              'Letras narrativas (como em álbuns de Taylor Swift ou diálogos cotidianos de séries dos anos 2000 em diante) são ricas em phrasal verbs e expressões idiomáticas naturais.',
            resources: [
              {
                id: 'res-en1',
                title: 'BBC Learning English',
                kind: 'site',
                url: 'https://www.bbc.co.uk/learningenglish',
              },
            ],
            exercises: [
              {
                id: 'ex-en1-1',
                kind: 'aberta',
                prompt:
                  'Anote uma expressão em inglês que você ouviu recentemente em uma música ou série, o que ela significa em contexto e crie uma frase sua usando-a.',
              },
            ],
            personalNotes: '',
            completed: false,
            mastery: 'em_andamento',
          },
        ],
      },
    ],
  },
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
