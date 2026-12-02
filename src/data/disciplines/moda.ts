import type { Discipline } from '../../types/journal'

export const MODA_DISCIPLINE: Discipline = {
  id: 'moda-fashion',
  name: 'Moda e Indústria Fashion',
  subtitle: 'História, décadas, alta-costura, economia, street style, tecidos, figurino e sustentabilidade',
  description:
    'Trilha completa de Moda e Indústria Fashion: da institucionalização da alta-costura em Paris às décadas do século XX, grandes maisons, Fashion Weeks, economia da moda, street style, tecidos, cores, figurino no cinema e consumo consciente.',
  accentColor: '#713E4D',
  category: 'moda',
  tags: ['Alta-Costura', 'História da Moda', 'Economia', 'Street Style', 'Figurino', 'Tecidos'],
  generalNotes: '',
  booksAndReferences: [
    {
      id: 'ref-moda-1',
      title: 'História da Moda — James Laver',
      kind: 'livro',
      note: 'Referência cronológica clássica sobre a evolução do vestuário ocidental.',
    },
    {
      id: 'ref-moda-2',
      title: 'O Império do Efêmero — Gilles Lipovetsky',
      kind: 'livro',
      note: 'Análise filosófica e sociológica sobre a moda na modernidade.',
    },
    {
      id: 'ref-moda-3',
      title: 'The Business of Fashion (BoF)',
      kind: 'site',
      url: 'https://www.businessoffashion.com',
      note: 'Análises econômicas e culturais da indústria global da moda.',
    },
    {
      id: 'ref-moda-4',
      title: 'Fédération de la Haute Couture et de la Mode',
      kind: 'site',
      url: 'https://www.fhcm.paris/en',
      note: 'Instituição oficial da alta-costura e da Paris Fashion Week.',
    },
  ],
  modules: [
    {
      id: 'mod-moda-1',
      title: 'Módulo 1 · História da Moda e Moda por Décadas',
      description:
        'Das raízes históricas do vestuário às grandes rupturas de silhueta de cada década do século XX até hoje.',
      lessons: [
        {
          id: 'les-moda-1',
          title: 'História da Moda e o Nascimento da Alta-Costura',
          durationMinutes: 45,
          learnContent:
            'Durante séculos, o vestuário refletiu rigidamente hierarquias sociais — inclusive por meio das chamadas leis suntuárias na Europa medieval e moderna, que regulavam quem podia usar seda, veludo ou certas cores. A moda como sistema moderno de renovação sazonal consolidou-se no século XIX em Paris.\n\nO marco decisivo foi o estilista inglês radicado em Paris Charles Frederick Worth (1825–1895), que abriu sua maison em 1858 e transformou o papel do costureiro: em vez de apenas executar ordens de clientes, passou a criar coleções autorais, apresentá-las em modelos vivos e assinar suas peças com etiqueta própria. Em 1868 nasceu a Chambre Syndicale, origem da atual Fédération de la Haute Couture et de la Mode.',
          factsVsInterpretations:
            'Fato histórico: a denominação "Haute Couture" tornou-se juridicamente protegida na França em 1945. Interpretação histórica: historiadores da cultura discutem como a imprensa ilustrada do século XIX e as lojas de departamento aceleraram a circulação do desejo estético para além da aristocracia.',
          observePrompt:
            'Ao observar vitrines ou roupas na rua hoje, identifique 3 elementos herdados da alfaiataria clássica ou da alta-costura (lapelas estruturadas, pences, pregas ou punhos abotoados) adaptados ao dia a dia.',
          popCultureConnection:
            'Observe como tapetes vermelhos (como o Met Gala) e turnês musicais funcionam hoje como o grande palco midiático da alta-costura artesanal.',
          resources: [
            {
              id: 'res-m1',
              title: 'Fédération de la Haute Couture et de la Mode',
              kind: 'site',
              url: 'https://www.fhcm.paris/en',
            },
          ],
          exercises: [
            {
              id: 'ex-m1-1',
              kind: 'multipla_escolha',
              prompt:
                'Qual mudança histórica inaugurou a figura moderna do estilista (couturier) com Charles Frederick Worth?',
              options: [
                'Produção em massa industrial com numeração padronizada.',
                'Criação de coleções autorais sazonais assinadas com etiqueta própria em uma maison.',
                'Eliminação dos ateliês artesanais em Paris.',
              ],
              correctOptionIndex: 1,
              explanation:
                'Worth inverteu a relação tradicional: o criador passou a propor silhuetas e assinar sua obra com etiqueta própria.',
            },
            {
              id: 'ex-m1-2',
              kind: 'observacao',
              prompt:
                'Exercício de observação cotidiana: descreva um detalhe de construção (gola, manga, cintura ou tecido) que chamou sua atenção em alguma roupa vista esta semana.',
            },
          ],
          personalNotes: '',
          completed: false,
          mastery: 'em_andamento',
        },
        {
          id: 'les-moda-decadas-1',
          title: 'Moda por Décadas (1920–1950): Dos Anos Loucos ao New Look',
          durationMinutes: 50,
          learnContent:
            'Cada década do século XX desenhou uma silhueta ligada ao seu tempo:\n\n• Anos 1920: após a Primeira Guerra, a silhueta se liberta do espartilho rígido — cintura deslocada para o quadril, vestidos retos mais curtos, uso de jérsei (Chanel) e cortes de cabelo curtos (à la garçonne).\n• Anos 1930: após a crise de 1929, a silhueta volta a alongar-se com elegância fluida, corte enviesado (Madeleine Vionnet) e forte influência do glamour do cinema de Hollywood.\n• Anos 1940: durante a Segunda Guerra Mundial, o racionamento de tecidos gera saias na altura do joelho, ombros estruturados e estilo utilitário. Em 1947, Christian Dior lança em Paris o "New Look" (coleção Corolle), com cintura marcada e saias amplas que usavam metros de tecido.\n• Anos 1950: consolidação da elegância estruturada, saias rodadas ou lápis, luvas e, em paralelo, o surgimento da cultura jovem (jeans, jaquetas e rock’n’roll).',
          factsVsInterpretations:
            'Fato: o nome "New Look" foi cunhado em 1947 por Carmel Snow, editora-chefe da Harper’s Bazaar, ao ver o desfile de Christian Dior. Debate cultural: enquanto parte do público celebrou o retorno do luxo após anos de escassez, críticos questionaram o retorno a cinturas constritivas.',
          observePrompt:
            'Compare duas fotos de moda (ou dois looks de filmes) ambientados nos anos 1920 e nos anos 1950: observe principalmente onde fica a linha da cintura e o volume da saia.',
          popCultureConnection:
            'Séries de época e editoriais contemporâneos recorrem constantemente à cintura marcada dos anos 1950 e ao corte enviesado dos anos 1930 para evocar romantismo ou glamour clássico.',
          resources: [
            {
              id: 'res-m-dec1',
              title: 'Victoria and Albert Museum (V&A) — Fashion History',
              kind: 'site',
              url: 'https://www.vam.ac.uk/collections/fashion',
            },
          ],
          exercises: [
            {
              id: 'ex-m-dec1-1',
              kind: 'multipla_escolha',
              prompt: 'Qual característica define o "New Look" lançado por Christian Dior em 1947?',
              options: [
                'Silhueta reta sem cintura marcada, típica dos anos 1920.',
                'Ombros suaves, cintura bem marcada e saia ampla e volumosa logo após o racionamento da guerra.',
                'Minissaia geométrica de vinil.',
              ],
              correctOptionIndex: 1,
              explanation:
                'O New Look rompeu drasticamente com a austeridade de tecido da Segunda Guerra, enfatizando a silhueta ampulheta.',
            },
          ],
          personalNotes: '',
          completed: false,
          mastery: 'para_revisar',
        },
        {
          id: 'les-moda-decadas-2',
          title: 'Moda por Décadas (1960–2000+): Juventude, Rupturas e Era Digital',
          durationMinutes: 50,
          learnContent:
            'A partir dos anos 1960, a moda deixa de ser ditada apenas pela elite parisiense:\n\n• Anos 1960: explosão da cultura jovem em Londres (Swinging London), popularização da minissaia (Mary Quant e André Courrèges), futurismo, estética mod e, em 1966, o smoking feminino "Le Smoking" de Yves Saint Laurent.\n• Anos 1970: pluralidade estética — hippie/boho, disco, alfaiataria desconstruída e a ruptura punk em Londres (Vivienne Westwood).\n• Anos 1980: poder corporativo (power dressing, ombreiras), cores vibrantes, fitness e a revolução conceitual dos estilistas japoneses em Paris (Rei Kawakubo e Yohji Yamamoto).\n• Anos 1990: reação minimalista (Calvin Klein, Jil Sander, Helmut Lang), grunge, supermodelos e streetwear.\n• Anos 2000 em diante: cultura pop Y2K, ascensão do fast fashion global, redes sociais, colaborações entre luxo e streetwear e busca crescente por arquivo/vintage.',
          factsVsInterpretations:
            'Fato: o debate sobre quem "inventou" a minissaia envolve tanto Mary Quant (que a popularizou nas ruas de Londres) quanto André Courrèges (na passarela parisiense), refletindo uma transformação cultural simultânea.',
          observePrompt:
            'Observe roupas usadas por jovens na rua esta semana: quais décadas (anos 1990 minimalista/grunge, anos 2000 Y2K ou anos 1970 boho) estão misturadas nos looks reais?',
          popCultureConnection:
            'Veja como artistas contemporâneas como Sabrina Carpenter dialogam com códigos dos anos 1960, enquanto diversas produções atuais revisitam o minimalismo dos anos 1990 e o Y2K dos anos 2000.',
          resources: [
            {
              id: 'res-m-dec2',
              title: 'The Costume Institute — The Met',
              kind: 'site',
              url: 'https://www.metmuseum.org/about-the-met/collection-areas/the-costume-institute',
            },
          ],
          exercises: [
            {
              id: 'ex-m-dec2-1',
              kind: 'proprias_palavras',
              prompt:
                'Escolha uma década entre 1960 e 1990 que mais chama sua atenção visualmente e explique quais elementos dela ainda aparecem hoje.',
            },
          ],
          personalNotes: '',
          completed: false,
          mastery: 'para_revisar',
        },
      ],
    },

    {
      id: 'mod-moda-maisons',
      title: 'Módulo 2 · Alta-Costura, Prêt-à-Porter, Grandes Estilistas e Maisons',
      description:
        'A arquitetura criativa e histórica das casas de moda e a transição do sob medida para o pronto para vestir.',
      lessons: [
        {
          id: 'les-moda-hp-pap',
          title: 'Alta-Costura × Prêt-à-Porter: Critérios, Artesanato e Mercado',
          durationMinutes: 40,
          learnContent:
            'A Haute Couture (alta-costura) representa o laboratório máximo de artesanato têxtil: bordados manuais (como os ateliês Métiers d’Art), modelagem exclusiva no corpo da cliente e centenas de horas de trabalho em uma única peça. Poucas casas no mundo recebem anualmente o selo oficial em Paris.\n\nJá o Prêt-à-Porter ("pronto para vestir"), consolidado a partir dos anos 1950–1960, permitiu que estilistas levassem sua visão estética para uma escala comercial mais ampla em grade de tamanhos, tornando-se o motor financeiro das grandes maisons enquanto a alta-costura sustenta prestígio, pesquisa de forma e imaginário cultural.',
          observePrompt:
            'Compare fotos de um desfile de Haute Couture e de um desfile de Prêt-à-Porter (Ready-to-Wear) da mesma maison (como Chanel ou Dior): o que muda no nível de acabamento, volume e usabilidade?',
          resources: [],
          exercises: [
            {
              id: 'ex-m-hppap-1',
              kind: 'multipla_escolha',
              prompt: 'Qual é hoje o principal papel da Alta-Costura dentro das grandes maisons de luxo?',
              options: [
                'Substituir completamente a venda de acessórios e perfumes.',
                'Atuar como laboratório máximo de artesanato, inovação estética e prestígio cultural da marca.',
                'Produzir roupas descartáveis em larga escala.',
              ],
              correctOptionIndex: 1,
              explanation:
                'O prêt-à-porter, acessórios e beleza sustentam grande parte do faturamento, enquanto a alta-costura preserva o saber-fazer artesanal e a aura criativa.',
            },
          ],
          personalNotes: '',
          completed: false,
          mastery: 'para_revisar',
        },
        {
          id: 'les-moda-estilistas',
          title: 'Grandes Estilistas e Casas de Moda: Códigos que Fizeram História',
          durationMinutes: 50,
          learnContent:
            'Conhecer grandes criadores ajuda a ler qualquer passarela atual porque quase tudo dialoga com seus códigos:\n\n• Gabrielle "Coco" Chanel: jérsei, tweed, vestidinho preto, conforto funcional e apropriação de códigos masculinos.\n• Cristóbal Balenciaga: considerado "o mestre de todos nós" por Dior; escultura pura no tecido, casaco casulo e arquitetura de volume.\n• Christian Dior: romantismo estruturado, cintura marcada e o ícone da jaqueta Bar.\n• Yves Saint Laurent: modernizou o guarda-roupa feminino com o smoking (Le Smoking), saharienne e diálogo com a arte (vestido Mondrian, 1965).\n• Rei Kawakubo (Comme des Garçons): questionou simetria, beleza convencional e a própria relação entre roupa e corpo.\n• Alexander McQueen: uniu alfaiataria impecável de Savile Row a narrativas teatrais, sombrias e poéticas.',
          factsVsInterpretations:
            'Fato histórico: o vestido Mondrian de Yves Saint Laurent (outono/inverno 1965) traduziu diretamente as telas geométricas do pintor Piet Mondrian em blocos de jérsei de lã sem costuras aparentes.',
          observePrompt:
            'Escolha um dos estilistas acima e procure 3 imagens históricas de suas peças principais (por exemplo, no acervo online do Met Museum ou V&A), anotando o que distingue sua silhueta.',
          resources: [
            {
              id: 'res-m-est',
              title: 'V&A — Acervo de Alta-Costura e Estilistas',
              kind: 'site',
              url: 'https://www.vam.ac.uk/collections/fashion',
            },
          ],
          exercises: [
            {
              id: 'ex-m-est-1',
              kind: 'aberta',
              prompt:
                'Entre os estilistas apresentados (Chanel, Balenciaga, Dior, YSL, Rei Kawakubo, McQueen), qual visão criativa mais conversa com o seu gosto estético e por quê?',
            },
          ],
          personalNotes: '',
          completed: false,
          mastery: 'para_revisar',
        },
        {
          id: 'les-moda-grifes',
          title: 'História das Marcas e Grifes: De Oficinas Artesanais a Conglomerados',
          durationMinutes: 40,
          learnContent:
            'Muitas das grifes mais famosas do mundo nasceram de ofícios específicos muito distantes das passarelas atuais: a Louis Vuitton começou fabricando baús de viagem impermeáveis em 1854; a Hermès nasceu em 1837 fazendo selas e arreios para carruagens; a Gucci começou em Florença em 1921 com artigos de couro e bagagem; a Prada surgiu em Milão em 1913 como loja de malas e couro.\n\nNo final do século XX, o mercado passou por forte concentração em grandes conglomerados de luxo (como LVMH, Kering e Richemont), o que mudou radicalmente a escala global de distribuição, marketing e sucessão de diretores criativos.',
          observePrompt:
            'Ao ver o símbolo ou um detalhe clássico de uma grife histórica (como fivelas de estribo ou padronagens de malas), repare como ele ainda remete ao ofício artesanal original da casa.',
          resources: [],
          exercises: [
            {
              id: 'ex-m-grif-1',
              kind: 'proprias_palavras',
              prompt:
                'Por que conhecer a origem artesanal de uma grife ajuda a diferenciar herança histórica de apenas um logotipo?',
            },
          ],
          personalNotes: '',
          completed: false,
          mastery: 'para_revisar',
        },
      ],
    },

    {
      id: 'mod-moda-economia',
      title: 'Módulo 3 · Fashion Weeks, Indústria, Economia e Tendências',
      description:
        'Como funciona o calendário global, a economia da moda, o Índice da Bainha e os ciclos de comportamento.',
      lessons: [
        {
          id: 'les-moda-2',
          title: 'Economia da Moda, Fashion Weeks e o Índice da Bainha',
          durationMinutes: 45,
          learnContent:
            'A indústria da moda move uma cadeia global imensa — da agricultura/indústria química das fibras à fiação, tecelagem, confecção, varejo e comunicação. As quatro grandes Fashion Weeks (Nova York, Londres, Milão e Paris — o circuito "Big Four", além de semanas relevantes como São Paulo Fashion Week e Tóquio) funcionam como calendário comercial e cultural onde coleções são apresentadas a compradores, jornalistas e público.\n\nNa relação entre moda e economia, ganhou fama a hipótese do "Índice da Bainha" (Hemline Index), associada ao economista George Taylor nos anos 1920: a ideia de que saias subiriam em períodos de prosperidade econômica e desceriam em crises. Pesquisas econômicas posteriores indicam que ela não funciona como lei estatística exata, mas ilustra de forma memorável como o clima econômico e social conversa com o imaginário visual.',
          factsVsInterpretations:
            'Fato: o circuito principal de desfiles de prêt-à-porter ocorre tradicionalmente duas vezes ao ano (outono/inverno e primavera/verão), cerca de 6 meses antes das peças chegarem às lojas. Limite analítico: o Hemline Index é uma observação cultural famosa, não um indicador econômico científico.',
          observePrompt:
            'Observe campanhas recentes de moda: em tempos de cautela econômica, você percebe mais discrição e tons neutros ("quiet luxury") ou cores intensas buscando otimismo?',
          popCultureConnection:
            'Repare na cobertura de Fashion Weeks em portais como Vogue e Business of Fashion: enquanto uma revista destaca emoção e imagem, a imprensa econômica analisa estoque, preço e estratégia.',
          resources: [
            {
              id: 'res-m2',
              title: 'The Business of Fashion',
              kind: 'site',
              url: 'https://www.businessoffashion.com',
            },
          ],
          exercises: [
            {
              id: 'ex-m2-1',
              kind: 'proprias_palavras',
              prompt:
                'Explique com suas próprias palavras por que o Índice da Bainha é interessante para pensar cultura e economia, mesmo não sendo uma regra matemática.',
            },
          ],
          personalNotes: '',
          completed: false,
          mastery: 'para_revisar',
        },
        {
          id: 'les-moda-tendencias',
          title: 'Tendências, Comportamento e Difusão Cultural',
          durationMinutes: 40,
          learnContent:
            'Como uma peça ou cor deixa de ser exceção e passa a aparecer em todo lugar? Estudos de comportamento e sociologia da moda descrevem três grandes dinâmicas:\n\n1. Trickle-down (de cima para baixo): nasce na alta moda ou em elites culturais e se populariza gradualmente.\n2. Bubble-up (de baixo para cima): surge em ruas, subculturas musicais, esportes ou comunidades locais e depois é absorvida pelas passarelas (ex.: jeans, tênis, moletom, estética punk e hip-hop).\n3. Trickle-across (horizontal): hoje acelerada pelas redes sociais, espalhando microtendências quase instantaneamente entre grupos paralelos.\n\nDiferenciar "microtendência passageira" (que dura semanas em vídeos curtos) de "macrotendência comportamental" (que reflete mudanças profundas de estilo de vida, trabalho e valores) desenvolve olhar maduro e independente.',
          observePrompt:
            'Anote no Caderno de Observações 1 exemplo atual de microtendência passageira e 1 exemplo de mudança duradoura de comportamento no modo como as pessoas se vestem.',
          resources: [],
          exercises: [
            {
              id: 'ex-m-tend-1',
              kind: 'multipla_escolha',
              prompt: 'Quando um estilo nasce nas ruas ou em cenas musicais jovens e depois chega às passarelas de luxo, chamamos esse movimento de:',
              options: ['Trickle-down', 'Bubble-up', 'Alta-costura clássica'],
              correctOptionIndex: 1,
              explanation:
                'No movimento bubble-up ("de baixo para cima"), a criatividade urbana e subcultural inspira a indústria formal da moda.',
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
      title: 'Módulo 4 · Street Style, Tecidos, Modelagem, Silhuetas e Cores',
      description:
        'A leitura prática da roupa: da rua à fibra têxtil, proporções, estampas e psicologia cultural das cores.',
      lessons: [
        {
          id: 'les-moda-3',
          title: 'Moda de Rua, Street Style e a Relação entre Passarelas e Ruas',
          durationMinutes: 40,
          learnContent:
            'O street style tornou-se um dos termômetros mais honestos da moda real. Muito antes das redes sociais, fotógrafos como Bill Cunningham (no The New York Times) e revistas como a britânica i-D mostraram que observar o modo como pessoas reais combinam peças nas calçadas revela criatividade, clima, economia local e identidade.\n\nEnquanto a passarela propõe um conceito condensado (às vezes teatral ou exagerado para comunicar uma ideia visual), a rua edita, simplifica e adapta esses elementos à vida concreta.',
          factsVsInterpretations:
            'Fato: Bill Cunningham fotografou as ruas de Nova York por quase 40 anos com olhar quase antropológico, dando o mesmo destaque a anônimos e celebridades quando a roupa revelava uma ideia visual genuína.',
          observePrompt:
            'Exercício prático de rua: na sua próxima saída, observe 5 pessoas e note qual elemento se repete (tipo de calçado, modelagem da calça, bolsa ou paleta de cores) — compare com o que aparece em vitrines ou revistas.',
          resources: [
            {
              id: 'res-m-ss',
              title: 'i-D Magazine',
              kind: 'site',
              url: 'https://i-d.co',
            },
          ],
          exercises: [
            {
              id: 'ex-m3-1',
              kind: 'observacao',
              prompt:
                'Descreva um padrão de street style que você observou na sua cidade recentemente e pense de onde essa influência veio.',
            },
          ],
          personalNotes: '',
          completed: false,
          mastery: 'para_revisar',
        },
        {
          id: 'les-moda-tecidos',
          title: 'Tecidos, Materiais e Fundamentos de Modelagem',
          durationMinutes: 45,
          learnContent:
            'Entender matéria-prima muda completamente a forma de enxergar — e escolher — qualquer roupa. As fibras dividem-se em três grupos principais:\n\n• Fibras naturais: algodão, linho (vegetais), lã e seda (animais) — costumam oferecer melhor respirabilidade, toque orgânico e envelhecimento nobre.\n• Fibras artificiais (celulósicas regeneradas): viscose, modal e liocel (Tencel) — vêm de polpa vegetal processada industrialmente, com ótimo caimento fluido.\n• Fibras sintéticas: poliéster, poliamida (náilon), acrílico e elastano — derivadas do petróleo; trazem resistência, secagem rápida e elasticidade, mas menor respirabilidade quando em 100%.\n\nNa modelagem, diferenciamos tecido plano (trama e urdume, mais estruturado, como linho e alfaiataria) de malha (laçadas entrelaçadas, flexível como jérsei e tricô) — e como pences, recortes e corte enviesado moldam a peça ao corpo.',
          observePrompt:
            'Pegue 3 peças do seu guarda-roupa e leia a etiqueta interna de composição. Compare o peso, o caimento e o conforto térmico de um tecido plano natural contra um sintético.',
          resources: [],
          exercises: [
            {
              id: 'ex-m-tec-1',
              kind: 'multipla_escolha',
              prompt: 'Qual é a diferença estrutural entre tecido plano (como linho/tricoline) e malha (como jérsei)?',
              options: [
                'Tecido plano é formado pelo cruzamento perpendicular de fios (urdume e trama); malha é formada por laçadas interligadas que dão elasticidade.',
                'Tecido plano é sempre sintético e malha é sempre natural.',
                'Não há diferença estrutural, apenas na cor.',
              ],
              correctOptionIndex: 0,
              explanation:
                'Essa diferença de construção explica por que tecidos planos mantêm estrutura de alfaiataria e malhas se ajustam ao movimento.',
            },
          ],
          personalNotes: '',
          completed: false,
          mastery: 'para_revisar',
        },
        {
          id: 'les-moda-cores',
          title: 'Silhuetas, Estampas e Psicologia Cultural das Cores',
          durationMinutes: 40,
          learnContent:
            'Antes mesmo de notar detalhes de costura, o olho humano lê três elementos em frações de segundo: silhueta (o contorno geral — reto, ampulheta, trapézio, oversized), proporção (onde a roupa divide o corpo visualmente) e cor/estampa.\n\nNa psicologia das cores, é essencial evitar fórmulas simplistas: embora tons quentes (vermelho, terracota, vinho) tendam a chamar atenção e tons frios/dessaturados (azul-marinho, verde-musgo, malva, bege) transmitam calma ou sobriedade, o significado das cores é profundamente histórico e cultural. O preto, por exemplo, já foi símbolo de luxo difícil de tingir na corte espanhola renascentista, depois de luto vitoriano e, no século XX, de elegância moderna e rebeldia urbana.',
          factsVsInterpretations:
            'Atenção crítica: tabelas populares de "cada cor significa exatamente X" ignoram que significados cromáticos mudam entre culturas e épocas históricas.',
          observePrompt:
            'Escolha uma foto editorial ou look de que você gosta muito e separe suas 3 cores principais (cor dominante, cor secundária e ponto de acento).',
          resources: [],
          exercises: [
            {
              id: 'ex-m-cor-1',
              kind: 'aberta',
              prompt:
                'Qual paleta de cores e qual silhueta mais traduzem sua personalidade hoje — e que sensações você percebe que elas comunicam?',
            },
          ],
          personalNotes: '',
          completed: false,
          mastery: 'para_revisar',
        },
      ],
    },

    {
      id: 'mod-moda-sociedade',
      title: 'Módulo 5 · Figurino, Identidade, Sociedade e Sustentabilidade',
      description:
        'A roupa como linguagem narrativa no cinema/séries, expressão identitária e consciência socioambiental.',
      lessons: [
        {
          id: 'les-moda-figurino',
          title: 'Figurino no Cinema, nas Séries e nos Videoclipes',
          durationMinutes: 45,
          learnContent:
            'Diferente da moda de passarela, o figurino (costume design) não existe para vender uma peça isolada: ele existe para construir personagens, situar época/classe social e contar subtextos emocionais antes mesmo de um diálogo começar.\n\nGrandes figurinistas trabalham lado a lado com a direção de fotografia e a direção de arte — porque uma roupa que funciona a olho nu pode perder textura ou brigar com o cenário sob a iluminação da câmera. Mudanças sutis de cor, desgaste do tecido ou ajuste da silhueta ao longo de uma série revelam amadurecimento, poder ou vulnerabilidade do personagem.',
          observePrompt:
            'Da próxima vez que assistir a um episódio de série ou filme, observe um personagem secundário ou principal: o que o figurino conta sobre a profissão, o momento emocional e o ambiente dele sem precisar de nenhuma fala?',
          popCultureConnection:
            'Conecte este tema com a aba "Estudos Interdisciplinares & Cultura Pop" para analisar figurinos de eras musicais e produções audiovisuais.',
          resources: [],
          exercises: [
            {
              id: 'ex-m-fig-1',
              kind: 'aberta',
              prompt:
                'Lembre-se de um filme, série ou videoclipe cujo figurino ficou gravado na sua memória: qual detalhe visual tornou aquele personagem inesquecível?',
            },
          ],
          personalNotes: '',
          completed: false,
          mastery: 'para_revisar',
        },
        {
          id: 'les-moda-sustentabilidade',
          title: 'Moda, Identidade, Sociedade e Sustentabilidade no Consumo',
          durationMinutes: 45,
          learnContent:
            'Vestir-se é um ato simultaneamente íntimo e social: equilibramos o desejo de pertencimento a grupos com a necessidade de expressar individualidade (como analisou o sociólogo Georg Simmel no início do século XX).\n\nNo século XXI, a velocidade extrema do fast fashion e ultra-fast fashion trouxe custos ambientais e humanos severos: alto consumo de água, descarte têxtil acelerado, microplásticos de fibras sintéticas e precarização em cadeias terceirizadas de costura. Movimentos como o Fashion Revolution (criado após o desabamento do edifício Rana Plaza em Bangladesh em 2013) impulsionaram a pergunta central "Quem fez minhas roupas?", incentivando transparência, durabilidade, brechós, reparo e um guarda-roupa autoral com menos excesso e mais intenção.',
          factsVsInterpretations:
            'Fato histórico: o colapso do complexo fabril Rana Plaza em Daca (Bangladesh), em 24 de abril de 2013, matou mais de 1.100 trabalhadores têxteis e marcou um divisor de águas global no debate sobre ética na cadeia da moda.',
          observePrompt:
            'Reflita sobre suas peças favoritas: o que faz uma roupa durar anos no seu guarda-roupa (tecido, caimento, memória ou versatilidade)?',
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
              id: 'ex-m-sust-1',
              kind: 'proprias_palavras',
              prompt:
                'Como é possível amar moda, estética e criatividade ao mesmo tempo em que praticamos um consumo mais consciente e livre da pressa?',
            },
          ],
          personalNotes: '',
          completed: false,
          mastery: 'para_revisar',
        },
        {
          id: 'les-moda-brasil',
          title: 'Moda Brasileira: Clima Tropical, Artesanato e Identidade Autoral',
          durationMinutes: 45,
          learnContent:
            'A moda brasileira construiu uma trajetória própria ao deixar de apenas copiar o calendário europeu de inverno e passar a valorizar clima tropical, cores, fluidez e técnicas artesanais regionais (como renda renascença, bilro, bordados nordestinos e estamparia botânica).\n\nNomes pioneiros como Zuzu Angel — que na década de 1970 uniu referências brasileiras marcantes a um desfile-protesto histórico nos EUA contra a ditadura militar após o desaparecimento de seu filho Stuart Angel — e o amadurecimento do circuito autoral a partir da criação do MorumbiFashion / São Paulo Fashion Week (nos anos 1990) consolidaram uma identidade criativa brasileira reconhecida internacionalmente.',
          factsVsInterpretations:
            'Fato histórico: Zuzu Angel realizou em setembro de 1971, em Nova York, um desfile-protesto com estampas de anjos amordaçados, pássaros engaiolados e manchas vermelhas para denunciar internacionalmente o regime militar brasileiro.',
          observePrompt:
            'Observe marcas autorais ou peças artesanais brasileiras: como tecidos leves, rendas e modelagens amplas respondem ao nosso clima e cultura?',
          resources: [],
          exercises: [
            {
              id: 'ex-m-br-1',
              kind: 'aberta',
              prompt:
                'De que maneira a história de Zuzu Angel mostra que a moda também pode ser linguagem política, artística e de memória?',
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
