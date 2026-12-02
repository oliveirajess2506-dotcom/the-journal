import type {
  ConnectionNode,
  CulturalRadarItem,
  DailyCuriosity,
  TimelineEvent,
} from '../types/journal'

export const INITIAL_RADAR_ITEMS: CulturalRadarItem[] = [
  {
    id: 'rad-vogue',
    name: 'Vogue',
    category: 'Revista de Moda',
    summary:
      'Fundada em 1892 nos Estados Unidos, é uma das publicações históricas mais influentes de moda, fotografia editorial e comportamento.',
    whyWorthKnowing:
      'Permite acompanhar cobertura de Fashion Weeks, ensaios de grandes fotógrafos e mudanças culturais no vestir ao longo de mais de um século.',
    whatYouCanLearn:
      'Direção de arte, leitura de desfiles, composição de capa e diálogo entre moda e cultura.',
    relatedDisciplineIds: ['moda-fashion', 'fotografia', 'comunicacao-cultura'],
    url: 'https://www.vogue.com',
    verifiedNote: 'Site oficial internacional.',
  },
  {
    id: 'rad-bazaar',
    name: "Harper's Bazaar",
    category: 'Revista de Moda',
    summary:
      'Fundada em 1867, foi a primeira revista americana de moda e teve papel decisivo na história do design gráfico editorial (como sob Alexey Brodovitch).',
    whyWorthKnowing:
      'Reúne olhar refinado para arte, tipografia editorial, fotografia clássica e moda contemporânea.',
    whatYouCanLearn:
      'Hierarquia tipográfica, história do editorial fotográfico e estética de revista.',
    relatedDisciplineIds: ['moda-fashion', 'fotografia', 'comunicacao-cultura'],
    url: 'https://www.harpersbazaar.com',
    verifiedNote: 'Site oficial internacional.',
  },
  {
    id: 'rad-dazed',
    name: 'Dazed',
    category: 'Publicação Digital',
    summary:
      'Publicação britânica independente fundada em 1991 dedicada à moda de vanguarda, música, cinema, fotografia jovem e contracultura.',
    whyWorthKnowing:
      'Amplia o repertório para além do luxo tradicional, mostrando cenas emergentes e linguagens visuais experimentais.',
    whatYouCanLearn:
      'Tendências de comportamento jovem, estética independente e cruzamento entre música e moda.',
    relatedDisciplineIds: ['moda-fashion', 'comunicacao-cultura', 'fotografia'],
    url: 'https://www.dazeddigital.com',
    verifiedNote: 'Portal oficial Dazed Digital.',
  },
  {
    id: 'rad-id',
    name: 'i-D',
    category: 'Revista de Moda',
    summary:
      'Criada em Londres em 1980 por Terry Jones, ficou célebre pelo foco em street style, subculturas urbanas e fotografia direta.',
    whyWorthKnowing:
      'Referência indispensável para entender como a moda nasce nas ruas e dialoga com a música.',
    whatYouCanLearn:
      'Street style, retrato documental e identidade visual de subculturas.',
    relatedDisciplineIds: ['moda-fashion', 'fotografia'],
    url: 'https://i-d.co',
    verifiedNote: 'Portal oficial i-D.',
  },
  {
    id: 'rad-bof',
    name: 'The Business of Fashion (BoF)',
    category: 'Publicação Digital',
    summary:
      'Veículo britânico dedicado à análise econômica, estratégica e cultural da indústria global da moda.',
    whyWorthKnowing:
      'Vai além da estética das passarelas para explicar cadeias produtivas, negócios de luxo, varejo e sustentabilidade.',
    whatYouCanLearn:
      'Economia da moda, geopolítica do consumo e bastidores das grandes casas.',
    relatedDisciplineIds: ['moda-fashion', 'geopolitica', 'comunicacao-cultura'],
    url: 'https://www.businessoffashion.com',
    verifiedNote: 'Site oficial (parte dos artigos exige assinatura; resumos abertos).',
  },
  {
    id: 'rad-ims',
    name: 'Instituto Moreira Salles (IMS)',
    category: 'Museu & Exposição',
    summary:
      'Instituição cultural brasileira com um dos maiores acervos de fotografia, música, cinema e literatura do país.',
    whyWorthKnowing:
      'Oferece acervo digital aberto, exposições de fotografia histórica e contemporânea e ensaios aprofundados em português.',
    whatYouCanLearn:
      'História da fotografia no Brasil, memória visual, cinema e curadoria.',
    relatedDisciplineIds: ['fotografia', 'historia-geral', 'comunicacao-cultura'],
    url: 'https://ims.com.br',
    verifiedNote: 'Site oficial do IMS Brasil.',
  },
  {
    id: 'rad-masp',
    name: 'MASP — Museu de Arte de São Paulo',
    category: 'Museu & Exposição',
    summary:
      'Um dos mais importantes museus do hemisfério sul, referência em arte ocidental, arte brasileira e exposições temáticas de moda e história.',
    whyWorthKnowing:
      'Disponibiliza boa parte do acervo catalogado online, com fichas históricas detalhadas das obras.',
    whatYouCanLearn:
      'História da arte, composição pictórica (essencial para fotografia) e contextos históricos.',
    relatedDisciplineIds: ['historia-geral', 'fotografia', 'moda-fashion'],
    url: 'https://masp.org.br',
    verifiedNote: 'Site oficial do MASP.',
  },
  {
    id: 'rad-magnum',
    name: 'Magnum Photos',
    category: 'Fotografia',
    summary:
      'Agência cooperativa de fotógrafos fundada em 1947 por Robert Capa, Henri Cartier-Bresson, George Rodger e David Seymour.',
    whyWorthKnowing:
      'Acervo extraordinário para treinar o olhar em composição, momento decisivo, luz natural e narrativa documental.',
    whatYouCanLearn:
      'Composição fotográfica, fotojornalismo, história visual do século XX e XXI.',
    relatedDisciplineIds: ['fotografia', 'historia-geral', 'geopolitica'],
    url: 'https://www.magnumphotos.com',
    verifiedNote: 'Site oficial Magnum Photos.',
  },
  {
    id: 'rad-anki',
    name: 'Anki (Revisão Espaçada)',
    category: 'Ferramenta de Estudo',
    summary:
      'Software gratuito e de código aberto de flashcards com repetição espaçada, muito utilizado por estudantes de idiomas.',
    whyWorthKnowing:
      'Ajuda a fixar vocabulário de Francês e Inglês em poucos minutos por dia de folga.',
    whatYouCanLearn:
      'Retenção de vocabulário, pronúncia e expressões cotidianas.',
    relatedDisciplineIds: ['frances', 'ingles'],
    url: 'https://apps.ankiweb.net',
    verifiedNote: 'Site oficial do projeto Anki.',
  },
  {
    id: 'rad-darktable',
    name: 'Darktable',
    category: 'Ferramenta de Estudo',
    summary:
      'Aplicativo gratuito e de código aberto para revelação RAW e edição fotográfica profissional.',
    whyWorthKnowing:
      'Permite praticar cor, exposição, curvas de contraste e tratamento editorial sem custo de assinatura.',
    whatYouCanLearn:
      'Edição de luz, color grading e fluxo de trabalho fotográfico.',
    relatedDisciplineIds: ['fotografia'],
    url: 'https://www.darktable.org',
    verifiedNote: 'Site oficial Darktable.',
  },
]

export const TIMELINE_EVENTS: TimelineEvent[] = [
  {
    id: 'tl-antiguidade',
    period: 'Antiguidade',
    decade: 'Séc. V a.C. – Séc. I d.C.',
    yearLabel: 'Antiguidade Clássica',
    region: 'Europa',
    title: 'Pólis Grega, Império Romano e Mundo Mediterrâneo',
    summary:
      'Consolidação da filosofia e do teatro na Grécia, expansão do Império Romano, malha viária mediterrânea e o cenário histórico do século I.',
    culturalConnections: [
      { area: 'História & Geopolítica', detail: 'Expansão da Pax Romana e administração imperial nas províncias da Judeia e Galileia.' },
      { area: 'Moda & Vestuário', detail: 'Túnicas, togas e drapeados onde corantes raros (como a púrpura de Tiro) indicavam status social.' },
      { area: 'Bíblia & Teologia', detail: 'Contexto histórico direto dos Evangelhos e das cartas paulinas no mundo greco-romano.' },
    ],
    relatedDisciplineIds: ['historia-geral', 'moda-fashion'],
    causalityNote:
      'A infraestrutura viária e o grego koiné facilitaram a circulação de ideias e textos no Mediterrâneo, sem que cada manifestação cultural derive de uma única causa.',
  },
  {
    id: 'tl-renascimento',
    period: 'Idade Moderna',
    decade: 'Séc. XV – XVI',
    yearLabel: '1450–1550',
    region: 'Europa',
    title: 'Renascimento, Prensa de Gutenberg e Expansões Marítimas',
    summary:
      'Revolução da imprensa na Europa, florescimento artístico-científico e chegada europeia às Américas e ao Brasil (1500).',
    culturalConnections: [
      { area: 'Comunicação', detail: 'A prensa de tipos móveis (c. 1450) acelerou a circulação de livros, panfletos e traduções bíblicas.' },
      { area: 'Arte & Olhar Visual', detail: 'Domínio da perspectiva linear na pintura — base de composição usada até hoje na fotografia.' },
      { area: 'História do Brasil', detail: 'Início da colonização portuguesa e encontro violento de povos indígenas, europeus e africanos.' },
    ],
    relatedDisciplineIds: ['historia-geral', 'comunicacao-cultura', 'fotografia'],
    causalityNote:
      'Simultaneidade histórica não significa causa única: o Renascimento artístico e as navegações atlânticas responderam a fatores comerciais, técnicos e políticos distintos que se entrecruzaram.',
  },
  {
    id: 'tl-sec19',
    period: 'Século XIX',
    decade: '1839–1895',
    yearLabel: 'Século XIX',
    region: 'Europa',
    title: 'Nascimento da Fotografia, da Alta-Costura e do Cinema',
    summary:
      'Em poucas décadas, a modernidade industrial inaugurou as grandes linguagens visuais contemporâneas.',
    culturalConnections: [
      { area: 'Fotografia', detail: 'Anúncio do daguerreótipo em 1839 revoluciona o retrato e o registro da realidade.' },
      { area: 'Moda', detail: 'Charles Frederick Worth abre sua maison em Paris (1858) e nasce a Alta-Costura moderna.' },
      { area: 'Cinema & Publicidade', detail: 'Primeiras exibições dos irmãos Lumière (1895) e explosão dos cartazes ilustrados urbanos.' },
    ],
    relatedDisciplineIds: ['fotografia', 'moda-fashion', 'comunicacao-cultura', 'historia-geral'],
    causalityNote:
      'A industrialização urbana e avanços ópticos/químicos criaram ambiente propício para esses três marcos ocorrerem no mesmo século.',
  },
  {
    id: 'tl-1920',
    period: 'Século XX',
    decade: 'Anos 1920',
    yearLabel: '1920–1929',
    region: 'Global',
    title: 'Anos Loucos, Modernismo e Libertação da Silhueta',
    summary:
      'Pós-Primeira Guerra Mundial, expansão do rádio e do jazz, Semana de Arte Moderna no Brasil (1922) e queda da Bolsa em 1929.',
    culturalConnections: [
      { area: 'Moda', detail: 'Cintura deslocada, corte à la garçonne, jérsei de Chanel e popularização de saias mais curtas.' },
      { area: 'Brasil', detail: 'Semana de Arte Moderna de 1922 em São Paulo busca linguagens brasileiras próprias.' },
      { area: 'Comunicação', detail: 'Consolidação do rádio como primeiro grande meio eletrônico de massa.' },
    ],
    relatedDisciplineIds: ['historia-geral', 'moda-fashion', 'comunicacao-cultura'],
    causalityNote:
      'A mudança na silhueta feminina acompanhou transformações urbanas e de trabalho feminino iniciadas já na Primeira Guerra, não apenas o ciclo da bolsa.',
  },
  {
    id: 'tl-1940',
    period: 'Século XX',
    decade: 'Anos 1940',
    yearLabel: '1939–1949',
    region: 'Global',
    title: 'Segunda Guerra Mundial, Nova Ordem Internacional e New Look',
    summary:
      'Conflito global (1939–1945), criação da ONU (1945) e da OTAN (1949), reconstrução europeia e início da Guerra Fria.',
    culturalConnections: [
      { area: 'Geopolítica', detail: 'Criação da ONU, Declaração Universal dos Direitos Humanos (1948) e polarização EUA × URSS.' },
      { area: 'Moda', detail: 'Do racionamento utilitário durante a guerra à opulência de tecido do New Look de Christian Dior (1947).' },
      { area: 'Fotografia', detail: 'Fundação da agência Magnum Photos (1947) e consolidação do fotojornalismo humanista.' },
    ],
    relatedDisciplineIds: ['historia-geral', 'geopolitica', 'moda-fashion', 'fotografia'],
    causalityNote:
      'O contraste entre sobriedade de guerra e o New Look exemplifica diálogo cultural com a escassez recente, embora a moda também respondesse à estratégia comercial francesa de recuperar Paris.',
  },
  {
    id: 'tl-1960',
    period: 'Século XX',
    decade: 'Anos 1960',
    yearLabel: '1960–1969',
    region: 'Global',
    title: 'Anos 1960: Guerra Fria, Juventude, Minissaia e Contracultura',
    summary:
      'Corrida espacial, movimentos pelos direitos civis, revolução cultural jovem, Bossa Nova/Tropicália e golpe militar de 1964 no Brasil.',
    culturalConnections: [
      { area: 'Guerra Fria & Geopolítica', detail: 'Muro de Berlim (1961), Crise dos Mísseis (1962), Guerra do Vietnã e chegada à Lua (1969).' },
      { area: 'Moda', detail: 'Ascensão do prêt-à-porter jovem, Mary Quant e a minissaia em Londres, futurismo de Courrèges e Le Smoking de YSL (1966).' },
      { area: 'Música & Cinema', detail: 'Beatles, Motown, Nouvelle Vague francesa, Cinema Novo e Tropicália no Brasil.' },
      { area: 'História do Brasil', detail: 'Inauguração de Brasília (1960) e instalação do regime militar em 1964, seguido por censura e resistência cultural.' },
    ],
    relatedDisciplineIds: ['historia-geral', 'geopolitica', 'moda-fashion', 'comunicacao-cultura'],
    causalityNote:
      'Atenção metodológica: eventos simultâneos nos anos 1960 compartilham o mesmo clima histórico (expansão demográfica jovem e televisão), mas cada cena nacional manteve causas políticas próprias.',
  },
  {
    id: 'tl-2000',
    period: 'Contemporâneo',
    decade: 'Anos 2000 em diante',
    yearLabel: '2000–Presente',
    region: 'Global',
    title: 'Era Digital, Redes Sociais, Streaming e Cultura Pop Globalizada',
    summary:
      'Aceleração da internet móvel, fotografia digital no bolso, reconfiguração da música/TV pelo streaming e debates sobre atenção e sustentabilidade.',
    culturalConnections: [
      { area: 'Comunicação', detail: 'Migração da hegemonia da TV aberta para plataformas digitais, algoritmos e criadores independentes.' },
      { area: 'Fotografia', detail: 'Democratização da câmera nos smartphones coexistindo com o renascimento da fotografia analógica.' },
      { area: 'Moda', detail: 'Aceleração dos microciclos digitais, debates sobre sustentabilidade e retorno cíclico de referências Y2K e vintage.' },
    ],
    relatedDisciplineIds: ['comunicacao-cultura', 'fotografia', 'moda-fashion', 'geopolitica'],
    causalityNote:
      'A tecnologia digital alterou velocidade de circulação cultural, mas escolhas estéticas e políticas continuam dependendo de decisões humanas e contextos locais.',
  },
]

export const INITIAL_CONNECTION_NODES: ConnectionNode[] = [
  {
    id: 'conn-taylor',
    title: 'Taylor Swift',
    subtitle: 'Cultura Pop Contemporânea',
    category: 'Cultura & Comunicação',
    summary:
      'Um fenômeno pop contemporâneo que funciona como laboratório vivo para observar como música, imagem, economia cultural e narrativa operam em conjunto.',
    links: [
      {
        area: 'Comunicação & Branding Crítico',
        disciplineId: 'comunicacao-cultura',
        insight:
          'Cada álbum é estruturado como um sistema coerente de símbolos (cores, tipografia, pistas narrativas) que convida o público à interpretação ativa.',
      },
      {
        area: 'Moda & Estética',
        disciplineId: 'moda-fashion',
        insight:
          'Figurinos de palco e aparições públicas dialogam com códigos de cada era (do romantismo bucólico ao glamour pop).',
      },
      {
        area: 'Fotografia & Direção de Arte',
        disciplineId: 'fotografia',
        insight:
          'Capas de discos e ensaios editoriais utilizam iluminação e granulação para definir o clima emocional antes mesmo da primeira faixa.',
      },
      {
        area: 'Inglês & Narrativa',
        disciplineId: 'ingles',
        insight:
          'Letras confessionais e ficcionais oferecem repertório rico de expressões idiomáticas, metáforas e estruturas narrativas.',
      },
    ],
  },
  {
    id: 'conn-ww2',
    title: 'Segunda Guerra Mundial',
    subtitle: 'Marco Histórico (1939–1945)',
    category: 'História & Geopolítica',
    summary:
      'O conflito que redesenhou fronteiras, instituições internacionais, tecnologia visual e a própria história do vestuário no século XX.',
    links: [
      {
        area: 'História Geral',
        disciplineId: 'historia-geral',
        insight:
          'Mobilização total, impactos civis profundos, Holocausto e reconstrução da Europa e do Japão.',
      },
      {
        area: 'Geopolítica',
        disciplineId: 'geopolitica',
        insight:
          'Origem direta da ONU (1945), dos julgamentos de Nuremberg, do Plano Marshall e da ordem bipolar da Guerra Fria.',
      },
      {
        area: 'Moda',
        disciplineId: 'moda-fashion',
        insight:
          'Racionamento de tecidos gerou silhuetas utilitárias; em 1947, o New Look de Dior reagiu com exuberância de metros de tecido.',
      },
      {
        area: 'Fotografia & Cinema',
        disciplineId: 'fotografia',
        insight:
          'Fotojornalismo de guerra (como Robert Capa) e o neorrealismo italiano no pós-guerra transformaram a estética documental.',
      },
    ],
  },
  {
    id: 'conn-anos60',
    title: 'Anos 1960 & Contracultura',
    subtitle: 'Década de Rupturas',
    category: 'História & Cultura',
    summary:
      'Uma década em que juventude, televisão, moda prêt-à-porter, disputas geopolíticas e música transformaram o cotidiano global.',
    links: [
      {
        area: 'Moda',
        disciplineId: 'moda-fashion',
        insight:
          'Pela primeira vez, a juventude passa a ditar silhuetas (minissaia, botas brancas, moda unissex e prêt-à-porter).',
      },
      {
        area: 'Comunicação',
        disciplineId: 'comunicacao-cultura',
        insight:
          'A televisão em larga escala transforma campanhas, música e debates políticos em eventos visuais compartilhados.',
      },
      {
        area: 'História & Brasil',
        disciplineId: 'historia-geral',
        insight:
          'No Brasil, convivem o entusiasmo cultural de Brasília/Bossa Nova/Tropicália e a ruptura democrática de 1964.',
      },
      {
        area: 'Francês & Cinema',
        disciplineId: 'frances',
        insight:
          'A Nouvelle Vague francesa renovou a linguagem cinematográfica com câmera na mão e locações reais nas ruas de Paris.',
      },
    ],
  },
  {
    id: 'conn-foto-editorial',
    title: 'Fotografia Editorial',
    subtitle: 'Luz, Moda e Narrativa Visual',
    category: 'Arte & Olhar Visual',
    summary:
      'O ponto de encontro entre técnica fotográfica, direção de arte, história da moda e comunicação simbólica.',
    links: [
      {
        area: 'Fotografia',
        disciplineId: 'fotografia',
        insight:
          'Domínio de exposição, luz natural/estúdio, lentes e direção de poses cria atmosfera e narrativa.',
      },
      {
        area: 'Moda',
        disciplineId: 'moda-fashion',
        insight:
          'O styling escolhe proporções, tecidos e cores para traduzir uma coleção em imagem memorável.',
      },
      {
        area: 'Comunicação & Semiótica',
        disciplineId: 'comunicacao-cultura',
        insight:
          'Cada objeto em cena atua como signo cultural que comunica época, temperatura emocional e referências artísticas.',
      },
    ],
  },
]

export const DAILY_CURIOSITIES: DailyCuriosity[] = [
  {
    id: 'cur-1',
    area: 'Moda & História',
    title: 'Por que a alta-costura tem proteção legal na França?',
    summary:
      'Na França, "Haute Couture" não é apenas um elogio estético: é uma denominação juridicamente protegida desde 1945.',
    context:
      'Para usar oficialmente o título em Paris, uma maison precisa atender a critérios rígidos avaliados pela Fédération de la Haute Couture et de la Mode, incluindo confecção sob medida à mão e ateliê próprio em Paris.',
    source: 'Fédération de la Haute Couture et de la Mode (fhcm.paris)',
    deepDiveSuggestion:
      'Explore a Aula 1 de Moda e Indústria Fashion para ver a passagem da alta-costura ao prêt-à-porter.',
    relatedDisciplineId: 'moda-fashion',
  },
  {
    id: 'cur-2',
    area: 'Fotografia',
    title: 'O significado literal da palavra "fotografia"',
    summary:
      'A palavra vem do grego antigo phōs (luz) e graphḗ (escrita ou desenho): literalmente, "desenhar com a luz".',
    context:
      'O termo foi popularizado na década de 1830 (incluindo o uso independente por Hercule Florence no Brasil em 1833 e por John Herschel na Inglaterra em 1839).',
    source: 'Instituto Moreira Salles (IMS) / História da Fotografia',
    deepDiveSuggestion:
      'Teste hoje fotografar um objeto perto da janela mudando apenas a direção da luz.',
    relatedDisciplineId: 'fotografia',
  },
  {
    id: 'cur-3',
    area: 'História & Comunicação',
    title: 'A prensa de Gutenberg e a velocidade das ideias',
    summary:
      'Por volta de 1450, a prensa de tipos móveis metálicos em Mainz reduziu drasticamente o custo e o tempo de reprodução de livros na Europa.',
    context:
      'Antes dela, manuscritos eram copiados à mão em oficinas e mosteiros. A impressão viabilizou a circulação ampla de literatura, ciência e traduções da Bíblia em línguas vernáculas.',
    source: 'Encyclopaedia Britannica — Johannes Gutenberg',
    deepDiveSuggestion:
      'Veja na Linha do Tempo como a imprensa coincide com o Renascimento.',
    relatedDisciplineId: 'historia-geral',
  },
  {
    id: 'cur-4',
    area: 'Bíblia & Idiomas Antigos',
    title: 'A Bíblia foi escrita originalmente em três línguas',
    summary:
      'O Antigo Testamento foi escrito majoritariamente em hebraico bíblico, com trechos em aramaico (como partes de Daniel e Esdras); o Novo Testamento foi escrito em grego koiné.',
    context:
      'O grego koiné era a língua comum do cotidiano e do comércio no Mediterrâneo do século I — não o grego erudito clássico — o que facilitou a leitura por comunidades comuns.',
    source: 'Gordon Fee & Douglas Stuart — Entendes o que Lês?',
    deepDiveSuggestion:
      'Abra a Biblioteca Bíblica e explore o Dicionário de termos originais (como Hesed, Shalom e Metanoia).',
  },
  {
    id: 'cur-5',
    area: 'Comunicação & Semiótica',
    title: 'A diferença entre denotação e conotação nas imagens',
    summary:
      'Roland Barthes mostrou que uma foto publicitária sempre opera em dois níveis simultâneos: o que mostra literalmente e o mito cultural que evoca.',
    context:
      'Um simples prato de massa fotografado sob luz quente pode denotar ingredientes, mas conotar "tradição italiana" e "acolhimento familiar".',
    source: 'Roland Barthes — Mitologias / Retórica da Imagem (1964)',
    deepDiveSuggestion:
      'Pratique na Aula 1 de Comunicação analisando um anúncio que você viu hoje.',
    relatedDisciplineId: 'comunicacao-cultura',
  },
  {
    id: 'cur-6',
    area: 'Moda & Cultura Urbana',
    title: 'Bill Cunningham e o olhar antropológico sobre as ruas',
    summary:
      'Durante quase 40 anos, o fotógrafo Bill Cunningham pedalou por Nova York registrando o que pessoas comuns vestiam de verdade nas ruas.',
    context:
      'Sua frase célebre — "o melhor desfile de moda está definitivamente nas ruas" — antecipou a centralidade do street style na moda contemporânea.',
    source: 'The New York Times Archives — On the Street',
    deepDiveSuggestion:
      'Anote no Caderno de Observações um detalhe de estilo interessante que notar na rua esta semana.',
    relatedDisciplineId: 'moda-fashion',
  },
  {
    id: 'cur-7',
    area: 'Geopolítica',
    title: 'Por que "Estado" e "Nação" não são sinônimos exatos?',
    summary:
      'Estado é uma entidade político-jurídica com território e governo; Nação é uma comunidade unida por história, cultura ou língua compartilhada.',
    context:
      'Compreender essa distinção esclarece diversos debates sobre fronteiras, autonomia regional e relações internacionais no mundo atual.',
    source: 'Introdução às Relações Internacionais / ONU',
    deepDiveSuggestion:
      'Confira o Módulo 1 de Geopolítica para treinar leitura crítica de notícias.',
    relatedDisciplineId: 'geopolitica',
  },
  {
    id: 'cur-8',
    area: 'Francês & Cotidiano',
    title: 'Por que dizer "Bonjour" é essencial na cultura francesa?',
    summary:
      'Na França, iniciar uma interação sem "Bonjour" antes de fazer uma pergunta pode soar brusco mesmo em lojas ou cafés.',
    context:
      'O cumprimento funciona como um reconhecimento mútuo de cortesia antes da conversa — um ótimo exemplo de que aprender um idioma é também aprender códigos culturais.',
    source: 'TV5MONDE — Savoir-vivre francophone',
    deepDiveSuggestion:
      'Treine o diálogo "Em um café em Paris" no Estúdio de Francês.',
    relatedDisciplineId: 'frances',
  },
]

export function getCuriosityForDate(isoDate: string, offset = 0): DailyCuriosity {
  let hash = 0
  for (let i = 0; i < isoDate.length; i++) {
    hash = (hash * 31 + isoDate.charCodeAt(i)) >>> 0
  }
  const index = (hash + offset) % DAILY_CURIOSITIES.length
  return DAILY_CURIOSITIES[index]
}
