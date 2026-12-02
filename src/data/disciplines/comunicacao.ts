import type { Discipline } from '../../types/journal'

export const COMUNICACAO_DISCIPLINE: Discipline = {
  id: 'comunicacao-cultura',
  name: 'Comunicação, Publicidade e Cultura',
  subtitle: 'História da publicidade, semiótica, audiovisual, direção de arte, marcas e cultura de consumo',
  description:
    'Recuperação e aprofundamento cultural, histórico, criativo e crítico em Comunicação e Publicidade — sem foco comercial, funis ou pressão por vendas. Rádio, TV, cinema, internet, roteiro, storytelling, direção de arte, semiótica, psicologia da comunicação, consumismo, marcas, influenciadores e representação social.',
  accentColor: '#8A5A66',
  category: 'comunicacao',
  tags: ['Semiótica', 'História da Publicidade', 'Audiovisual', 'Direção de Arte', 'Cultura de Consumo'],
  generalNotes: '',
  booksAndReferences: [
    { id: 'ref-com-1', title: 'Mitologias — Roland Barthes', kind: 'livro', note: 'Clássico essencial sobre signos e mitos na publicidade e cultura cotidiana.' },
    { id: 'ref-com-2', title: 'Modos de Ver — John Berger', kind: 'livro', note: 'Análise brilhante sobre pintura, fotografia, olhar e imagens publicitárias.' },
    { id: 'ref-com-3', title: 'Os Meios de Comunicação como Extensões do Homem — Marshall McLuhan', kind: 'livro', note: 'Reflexão fundamental sobre como cada mídia altera a percepção humana ("o meio é a mensagem").' },
  ],
  modules: [
    {
      id: 'mod-com-1',
      title: 'Módulo 1 · História da Publicidade e Semiótica',
      description: 'Do cartaz e do rádio à TV, cinema e internet — e como ler imagens com autonomia crítica.',
      lessons: [
        {
          id: 'les-com-historia',
          title: 'História da Publicidade: Cartazes, Imprensa, Rádio e Cinema',
          durationMinutes: 45,
          learnContent:
            'A publicidade moderna nasceu nas grandes cidades industriais do século XIX com a litografia colorida e cartazes artísticos (como os de Henri de Toulouse-Lautrec em Paris), evoluindo para anúncios de jornal e revistas ilustradas.\n\nNa primeira metade do século XX, o rádio inaugurou a intimidade sonora nos lares com jingles memoráveis e patrocínio de radionovelas; enquanto o cinema trouxe projeção em tela grande, trilhas orquestradas e o entrelaçamento histórico entre estrelas de Hollywood e o imaginário de consumo.',
          observePrompt:
            'Repare em slogans ou jingles antigos que ainda moram na memória coletiva brasileira: o que os tornou inesquecíveis (ritmo, rima, humor ou afeto)?',
          resources: [],
          exercises: [
            {
              id: 'ex-c-hist-1',
              kind: 'aberta',
              prompt: 'Qual a diferença entre convencer alguém por meio de um cartaz silencioso na rua versus uma voz falando pelo rádio dentro de casa?',
            },
          ],
          personalNotes: '',
          completed: false,
          mastery: 'para_revisar',
        },
        {
          id: 'les-com-tv-web',
          title: 'Publicidade na Televisão e na Era da Internet',
          durationMinutes: 45,
          learnContent:
            'A partir dos anos 1950 e 1960, a televisão tornou-se a grande praça pública visual — consolidando a chamada "Revolução Criativa" (duplas de redação e direção de arte que valorizavam inteligência, humor e síntese visual em 30 segundos, campo em que a publicidade brasileira ganhou renome internacional).\n\nCom a internet e as redes sociais, o modelo mudou radicalmente: saiu da mensagem única de massa para segmentação por dados, formatos ultracurtos, memes e publicidade embutida na fala de criadores — borrando a fronteira entre entretenimento, jornalismo e anúncio.',
          observePrompt:
            'Compare um comercial clássico de TV que você lembra com um anúncio atual em vídeo vertical: qual dá mais espaço para história e qual busca reação imediata?',
          resources: [],
          exercises: [
            {
              id: 'ex-c-tv-1',
              kind: 'proprias_palavras',
              prompt: 'Por que a frase de Marshall McLuhan "o meio é a mensagem" ajuda a entender a passagem da TV para as redes sociais?',
            },
          ],
          personalNotes: '',
          completed: false,
          mastery: 'para_revisar',
        },
        {
          id: 'les-com-1',
          title: 'Semiótica no Cotidiano: Denotação, Conotação e Mitos Culturais',
          durationMinutes: 45,
          learnContent:
            'A Semiótica investiga como signos (palavras, cores, sons, objetos, gestos) produzem sentido. Seguindo Roland Barthes, qualquer anúncio ou foto opera em dois planos:\n\n• Denotação: o que está literalmente presente na imagem.\n• Conotação: os sentidos simbólicos, afetivos e culturais evocados (liberdade, sucesso, aconchego, rebeldia, tradição).\n\nDominar essa leitura desperta o olhar criativo e funciona como antídoto contra manipulações emocionais rasas.',
          factsVsInterpretations:
            'Referência teórica: Charles Sanders Peirce (ícone, índice e símbolo) e Ferdinand de Saussure / Roland Barthes são os grandes pilares históricos da semiótica e semiologia.',
          observePrompt:
            'Escolha uma propaganda ou embalagem hoje e separe o que é denotação (literal) e o que é conotação (simbólico).',
          resources: [],
          exercises: [
            {
              id: 'ex-c1-1',
              kind: 'multipla_escolha',
              prompt: 'Em um anúncio de perfume filmado em uma sacada ao pôr do sol, qual frase descreve a CONOTAÇÃO?',
              options: [
                'Há um frasco de vidro sobre um parapeito de pedra.',
                'A cena sugere romance, sofisticação e nostalgia.',
                'O vídeo dura 30 segundos.',
              ],
              correctOptionIndex: 1,
              explanation: 'Conotação refere-se aos valores simbólicos e culturais evocados pelos signos.',
            },
          ],
          personalNotes: '',
          completed: false,
          mastery: 'em_andamento',
        },
      ],
    },
    {
      id: 'mod-com-2',
      title: 'Módulo 2 · Audiovisual, Direção de Arte e Identidade de Marcas',
      description: 'Narrativa visual, roteiro, estética gráfica e construção cultural de marcas.',
      lessons: [
        {
          id: 'les-com-story',
          title: 'Linguagem Audiovisual, Roteiro e Storytelling',
          durationMinutes: 45,
          learnContent:
            'No audiovisual (cinema, séries, documentários, clipes e filmes publicitários), uma história cativante nasce da combinação entre ponto de vista, conflito humano, ritmo de montagem, silêncio e trilha sonora.\n\nO princípio clássico do roteiro — "mostre, não apenas diga" (show, don’t tell) — ensina que um gesto pequeno, um olhar ou um objeto fora do lugar comunica muito mais verdade do que um texto explicativo longo.',
          observePrompt:
            'Assista a 1 minuto de uma série ou videoclipe sem áudio e anote tudo o que você conseguiu entender apenas pelo enquadramento, expressão e montagem.',
          resources: [],
          exercises: [
            {
              id: 'ex-c-st-1',
              kind: 'aberta',
              prompt: 'Lembre-se de uma cena ou campanha que emocionou você com pouquíssimas palavras: que recurso visual ou sonoro fez aquilo funcionar?',
            },
          ],
          personalNotes: '',
          completed: false,
          mastery: 'para_revisar',
        },
        {
          id: 'les-com-dir-arte',
          title: 'Direção de Arte, Tipografia e Construção Visual',
          durationMinutes: 45,
          learnContent:
            'A direção de arte traduz conceitos abstratos em escolhas visuais concretas: tipografia (serifadas editoriais evocam tradição e literatura; sem serifa geométricas evocam modernidade), paleta cromática, grid/espaço em branco, texturas e direção fotográfica.\n\nOlhar revistas históricas como Harper’s Bazaar (sob Alexey Brodovitch) ou capas de álbuns icônicos mostra como hierarquia visual e respiro fazem a imagem parecer atemporal em vez de poluída.',
          observePrompt:
            'Compare a capa de um livro ou revista que você acha elegante com um panfleto confuso: note o papel do espaço em branco e da limitação de fontes.',
          resources: [],
          exercises: [
            {
              id: 'ex-c-da-1',
              kind: 'observacao',
              prompt: 'Escolha uma capa de álbum ou revista que você admira e descreva sua tipografia, paleta e ponto focal.',
            },
          ],
          personalNotes: '',
          completed: false,
          mastery: 'para_revisar',
        },
        {
          id: 'les-com-branding',
          title: 'Branding e Construção Cultural de Marcas (Visão Crítica)',
          durationMinutes: 40,
          learnContent:
            'Branding, visto sob lente cultural e não apenas mercadológica, é o conjunto de memórias, códigos visuais, valores e histórias que se acumulam em torno de uma marca, instituição ou artista ao longo do tempo.\n\nQuando uma identidade é coerente — pense em casas históricas de moda, museus como o MASP ou eras musicais na cultura pop — ela cria reconhecimento imediato mesmo sem exibir um logotipo gigante. O olhar crítico também permite perceber quando marcas usam discursos sociais apenas como estética superficial ("washing").',
          observePrompt:
            'Pense em uma marca ou instituição cultural que você reconheceria mesmo com o nome tampado: quais códigos visuais ou sonoros entregam sua identidade?',
          resources: [],
          exercises: [
            {
              id: 'ex-c-br-1',
              kind: 'proprias_palavras',
              prompt: 'Qual a diferença entre identidade cultural consistente e apenas um logotipo bonito?',
            },
          ],
          personalNotes: '',
          completed: false,
          mastery: 'para_revisar',
        },
      ],
    },
    {
      id: 'mod-com-3',
      title: 'Módulo 3 · Psicologia da Comunicação e Cultura de Consumo',
      description: 'Como percebemos mensagens, por que desejamos objetos e como ler o consumismo com lucidez.',
      lessons: [
        {
          id: 'les-com-psico',
          title: 'Psicologia da Comunicação, Percepção e Economia da Atenção',
          durationMinutes: 40,
          learnContent:
            'Nossa mente não absorve informações de modo neutro: filtramos o mundo por atenção seletiva, memória emocional, prova social (tendência a confiar no que outros valorizam) e escassez percebida.\n\nNo ambiente digital contemporâneo, a própria atenção humana tornou-se o recurso mais disputado ("economia da atenção"). Entender esses mecanismos psicológicos ajuda a proteger seu foco, ler discursos persuasivos com calma e criar comunicações mais éticas e humanas.',
          observePrompt:
            'Repare hoje em quantas notificações ou títulos sensacionalistas tentam capturar sua atenção por meio de urgência artificial.',
          resources: [],
          exercises: [
            {
              id: 'ex-c-psi-1',
              kind: 'aberta',
              prompt: 'Que gatilho de atenção ou urgência você mais percebe hoje nas redes sociais — e como consegue manter distância crítica dele?',
            },
          ],
          personalNotes: '',
          completed: false,
          mastery: 'para_revisar',
        },
        {
          id: 'les-com-consumo',
          title: 'Comportamento do Consumidor, Cultura de Consumo e Consumismo',
          durationMinutes: 45,
          learnContent:
            'Consumir bens e cultura faz parte da vida humana; já o consumismo acontece quando a promessa de identidade, alívio emocional ou pertencimento é transferida para a compra infinita de novidades.\n\nPensadores como John Berger ("Modos de Ver") mostraram que grande parte da publicidade cria uma leve insatisfação com o presente para oferecer um futuro glamouroso através do objeto anunciado. Estudar esse fenômeno devolve prazer genuíno pela estética sem cair na ansiedade de posse.',
          observePrompt:
            'Da próxima vez que desejar algo visto na internet, anote no Caderno de Observações: "Eu gosto da beleza da imagem ou realmente preciso desse objeto na minha vida?"',
          resources: [],
          exercises: [
            {
              id: 'ex-c1-2',
              kind: 'proprias_palavras',
              prompt: 'Como o estudo crítico da publicidade nos ajuda a apreciar arte e estética com mais liberdade diante do consumismo?',
            },
          ],
          personalNotes: '',
          completed: false,
          mastery: 'para_revisar',
        },
      ],
    },
    {
      id: 'mod-com-4',
      title: 'Módulo 4 · Influenciadores, Representação Social e Cultura Pop',
      description: 'Mídia contemporânea, imagem pública, diversidade e diálogo com a cultura popular.',
      lessons: [
        {
          id: 'les-com-influenciadores',
          title: 'Influenciadores, Relações Parassociais e Sociedade Digital',
          durationMinutes: 40,
          learnContent:
            'Na sociologia da comunicação, chama-se "relação parassocial" o vínculo unilateral de proximidade que sentimos com figuras públicas, artistas ou criadores que acompanhamos diariamente pelas telas.\n\nEssa proximidade transformou influenciadores em novos mediadores culturais de gosto, moda e estilo de vida — combinando autenticidade percebida com contratos comerciais. Reconhecer essa dinâmica permite acompanhar criadores de que gostamos com leveza, sem comparar nossa vida real aos bastidores editados de ninguém.',
          observePrompt:
            'Observe como a linguagem de câmera na mão e "conversa no quarto" cria sensação de amizade — uma técnica comunicacional muito distinta da TV tradicional.',
          resources: [],
          exercises: [
            {
              id: 'ex-c-inf-1',
              kind: 'proprias_palavras',
              prompt: 'O que é uma relação parassocial e por que entendê-la torna nossa relação com redes sociais mais saudável?',
            },
          ],
          personalNotes: '',
          completed: false,
          mastery: 'para_revisar',
        },
        {
          id: 'les-com-representacao',
          title: 'Publicidade, Representação Social e Cultura Popular',
          durationMinutes: 45,
          learnContent:
            'A mídia não apenas reflete a sociedade: ela participa da construção do que uma época considera normal, desejável ou visível. Analisar quem ocupa o centro da imagem em novelas, filmes, revistas e campanhas — em termos de gênero, raça, idade, corpos e regiões do Brasil — revela transformações culturais profundas ao longo das décadas.\n\nAo mesmo tempo, a comunicação dialoga o tempo inteiro com a cultura popular (música, gírias, festas, humor e memes), transformando referências coletivas em linguagem compartilhada.',
          observePrompt:
            'Compare capas de revistas brasileiras de 20 anos atrás com capas recentes: o que mudou na representação de beleza, corpos e protagonismo?',
          resources: [],
          exercises: [
            {
              id: 'ex-c-rep-1',
              kind: 'aberta',
              prompt: 'Qual mudança na representação social em filmes, séries ou publicidade você considera mais positiva nos últimos anos?',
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
