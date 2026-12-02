import type { Discipline } from '../../types/journal'

export const FOTOGRAFIA_DISCIPLINE: Discipline = {
  id: 'fotografia',
  name: 'Fotografia',
  subtitle: 'Da história e triângulo de exposição ao retrato, moda, editorial, eventos e edição',
  description:
    'Formação visual do básico ao avançado: história da fotografia, câmeras, ISO, abertura, obturador, foco, composição, iluminação natural e artificial, retratos, moda, editorial, casamentos/eventos, direção de poses, edição e grandes fotógrafos.',
  accentColor: '#37312F',
  category: 'fotografia',
  tags: ['Exposição', 'Composição', 'Iluminação', 'Moda & Editorial', 'Retratos', 'Edição'],
  generalNotes: '',
  booksAndReferences: [
    { id: 'ref-foto-1', title: 'Sobre Fotografia — Susan Sontag', kind: 'livro', note: 'Ensaios essenciais sobre cultura e ética da imagem.' },
    { id: 'ref-foto-2', title: 'A Câmara Clara — Roland Barthes', kind: 'livro', note: 'Reflexão sobre memória, studium e punctum na fotografia.' },
    { id: 'ref-foto-3', title: 'Magnum Photos Archive', kind: 'site', url: 'https://www.magnumphotos.com' },
    { id: 'ref-foto-4', title: 'Instituto Moreira Salles (IMS) — Fotografia', kind: 'site', url: 'https://ims.com.br' },
  ],
  modules: [
    {
      id: 'mod-foto-1',
      title: 'Módulo 1 · História, Câmeras, Exposição e Foco',
      description: 'Base técnica sólida aplicável tanto a câmeras dedicadas quanto ao modo manual/pro do celular.',
      lessons: [
        {
          id: 'les-foto-1',
          title: 'História da Fotografia e o Triângulo da Exposição (ISO, Abertura, Obturador)',
          durationMinutes: 45,
          learnContent:
            'Da câmara escura renascentista ao daguerreótipo (anunciado em 1839) e aos experimentos independentes de Hercule Florence no Brasil (1833), fotografar sempre significou controlar a luz sobre uma superfície sensível.\n\nToda exposição resulta do equilíbrio entre três controles:\n1. Abertura (f/1.8, f/4, f/11): controla a quantidade de luz e a profundidade de campo (f menor = fundo mais desfocado; f maior = mais planos nítidos).\n2. Velocidade do obturador (1/1000s, 1/60s, 1s): define o tempo de entrada de luz (rápida congela movimento; lenta cria rastro/movimento).\n3. ISO (100 a 3200+): sensibilidade do sensor (ISO baixo = imagem mais limpa; ISO alto ajuda em pouca luz com mais ruído).',
          factsVsInterpretations:
            'Princípio óptico objetivo: abrir 1 ponto de diafragma, dobrar o tempo de exposição ou dobrar o ISO equivale a +1 EV (o dobro de luz).',
          observePrompt:
            'Prática imediata com seu celular ou câmera: fotografe um objeto perto da janela mudando o ponto de exposição (toque na área mais clara vs. mais escura) e compare o clima da imagem.',
          resources: [
            { id: 'res-f1', title: 'Instituto Moreira Salles (IMS)', kind: 'site', url: 'https://ims.com.br' },
          ],
          exercises: [
            {
              id: 'ex-f1-1',
              kind: 'multipla_escolha',
              prompt: 'Para um retrato com fundo suavemente desfocado, qual combinação ajuda mais?',
              options: [
                'Abertura ampla (número f menor, como f/1.8 ou f/2.8) e distância entre o retratado e o fundo.',
                'Diafragma fechado em f/16 encostando a pessoa na parede.',
                'Aumentar o ISO ao máximo sob sol do meio-dia.',
              ],
              correctOptionIndex: 0,
              explanation: 'Aberturas amplas e maior separação física entre sujeito e fundo criam desfoque suave (bokeh).',
            },
          ],
          personalNotes: '',
          completed: false,
          mastery: 'em_andamento',
        },
        {
          id: 'les-foto-comp',
          title: 'Foco, Composição e Iluminação Natural e Artificial',
          durationMinutes: 45,
          learnContent:
            'Uma boa composição guia o olhar com intenção: regra dos terços, linhas-guia (corredores, janelas, sombras), enquadramento natural, espaço negativo (respiro visual — muito usado em revistas editoriais) e atenção às bordas do quadro para evitar distrações.\n\nNa iluminação, observe sempre três qualidades da luz: direção (frontal suaviza texturas; lateral a 45° cria volume e profundidade; contraluz desenha silhueta), dureza (sol direto = sombras marcadas; janela nublada ou difusor = luz suave) e temperatura de cor (luz quente de fim de tarde × luz fria de sombra/LED).',
          observePrompt:
            'Exercício prático em casa: fotografe uma xícara ou livro sob 3 direções de luz da janela (frontal, lateral 45° e contraluz) e anote qual valorizou mais a textura.',
          resources: [],
          exercises: [
            {
              id: 'ex-f1-2',
              kind: 'observacao',
              prompt: 'Descreva o resultado do seu teste de luz frontal, lateral e contraluz perto da janela.',
            },
          ],
          personalNotes: '',
          completed: false,
          mastery: 'para_revisar',
        },
      ],
    },
    {
      id: 'mod-foto-2',
      title: 'Módulo 2 · Retratos, Moda, Editorial, Eventos, Edição e Mestres',
      description: 'Da direção de poses e direção de arte à edição editorial e estudo de grandes fotógrafos.',
      lessons: [
        {
          id: 'les-foto-2',
          title: 'Retratos, Direção de Poses, Fotografia de Moda e Editorial',
          durationMinutes: 45,
          learnContent:
            'No retrato e na fotografia de moda, a técnica serve à conexão humana e à narrativa. Em vez de pedir poses rígidas, dirija microações naturais ("olhe para a luz da janela", "caminhe devagar", "ajuste o casaco") e foque sempre nos olhos.\n\nNa fotografia editorial, luz, paleta de cores, styling e locação trabalham juntos sob uma direção de arte coerente. Estude mestres distintos: Richard Avedon (movimento e expressão), Irving Penn (rigor geométrico e minimalismo), Henri Cartier-Bresson (instante decisivo), Annie Leibovitz (retratos narrativos) e Sebastião Salgado (preto e branco documental).',
          observePrompt:
            'Escolha uma foto editorial de revista (Vogue, Dazed ou Harper’s Bazaar) e faça engenharia reversa: de onde vem a luz? Qual a distância da lente? Quais cores dominam?',
          resources: [
            { id: 'res-f2', title: 'Magnum Photos', kind: 'site', url: 'https://www.magnumphotos.com' },
          ],
          exercises: [
            {
              id: 'ex-f2-1',
              kind: 'aberta',
              prompt: 'Planeje um mini-editorial de 3 fotos usando apenas o equipamento que você tem hoje: tema, luz, paleta e direção.',
            },
          ],
          personalNotes: '',
          completed: false,
          mastery: 'para_revisar',
        },
        {
          id: 'les-foto-eventos-edicao',
          title: 'Eventos, Casamentos e Fluxo Editorial de Edição',
          durationMinutes: 40,
          learnContent:
            'Fotografar eventos e casamentos combina três olhares no mesmo dia: documental (gestos espontâneos sem interrupção), retrato (luz cuidada em poucos minutos) e detalhes (ambiente, flores, tecidos, arquitetura). Antecipar o momento e dominar velocidades seguras contra tremidos são essenciais.\n\nNa edição (em ferramentas como Lightroom, Darktable ou Snapseed), siga uma ordem limpa: (1) curadoria e corte/horizonte, (2) balanço de branco, (3) exposição e contraste/curvas, (4) ajuste sutil de cores (HSL) preservando tons de pele naturais e coerência entre todas as fotos da mesma série.',
          observePrompt:
            'Pegue uma foto sua recente e teste ajustar apenas temperatura de cor, sombras e recorte — observe como pequenos ajustes elevam o acabamento editorial sem parecer artificial.',
          resources: [
            { id: 'res-f-dark', title: 'Darktable (Editor RAW gratuito)', kind: 'site', url: 'https://www.darktable.org' },
          ],
          exercises: [
            {
              id: 'ex-f-ed-1',
              kind: 'proprias_palavras',
              prompt: 'Por que manter coerência de cor e contraste entre fotos de uma mesma série (ou evento) faz tanta diferença na leitura final?',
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

export const COMUNICACAO_DISCIPLINE: Discipline = {
  id: 'comunicacao-cultura',
  name: 'Comunicação, Publicidade e Cultura',
  subtitle: 'História da publicidade, semiótica, audiovisual, marcas e leitura crítica (sem pressão comercial)',
  description:
    'Abordagem cultural, histórica, criativa e crítica da Comunicação e Publicidade: rádio, TV, cinema, internet, roteiro, storytelling, direção de arte, semiótica, comportamento, cultura de consumo, branding, influenciadores e representação social.',
  accentColor: '#8A5A66',
  category: 'comunicacao',
  tags: ['Semiótica', 'História da Publicidade', 'Audiovisual', 'Cultura de Consumo', 'Branding Crítico'],
  generalNotes: '',
  booksAndReferences: [
    { id: 'ref-com-1', title: 'Mitologias — Roland Barthes', kind: 'livro', note: 'Clássico sobre signos e mitos na cultura de massa e publicidade.' },
    { id: 'ref-com-2', title: 'Modos de Ver — John Berger', kind: 'livro', note: 'Leitura crítica sobre arte, fotografia, olhar e imagens publicitárias.' },
  ],
  modules: [
    {
      id: 'mod-com-1',
      title: 'Módulo 1 · História da Publicidade e Semiótica',
      description: 'Do cartaz e do rádio à televisão, cinema e internet — e como ler signos com autonomia crítica.',
      lessons: [
        {
          id: 'les-com-1',
          title: 'Semiótica no Cotidiano: Denotação, Conotação e Mitos Culturais',
          durationMinutes: 45,
          learnContent:
            'A publicidade é uma das maiores fábricas de símbolos da modernidade. Com a Semiótica (especialmente a leitura cultural proposta por Roland Barthes), aprendemos a desmontar qualquer imagem em duas camadas:\n\n• Denotação: o conteúdo literal visível (um objeto, um rosto, uma paisagem).\n• Conotação: os sentidos culturais e emocionais sugeridos pela luz, cor, enquadramento, música e palavras (sofisticação, pertencimento, nostalgia, sucesso).\n\nTreinar esse olhar amplia tanto sua sensibilidade criativa quanto sua liberdade crítica diante da cultura de consumo.',
          factsVsInterpretations:
            'Conceito teórico: Roland Barthes aplicou a semiótica à publicidade em obras como "Mitologias" (1957) e "Retórica da Imagem" (1964).',
          observePrompt:
            'Escolha um anúncio que você viu hoje e anote em duas colunas: o que ele mostra literalmente (denotação) e qual promessa emocional ou estilo de vida ele associa ao produto (conotação).',
          resources: [],
          exercises: [
            {
              id: 'ex-c1-1',
              kind: 'multipla_escolha',
              prompt: 'Em um anúncio de perfume filmado numa sacada ao pôr do sol, qual frase descreve a CONOTAÇÃO?',
              options: [
                'Há um frasco de vidro sobre um parapeito de pedra.',
                'A cena sugere romance, sofisticação e nostalgia europeia.',
                'O vídeo tem 30 segundos de duração.',
              ],
              correctOptionIndex: 1,
              explanation: 'Conotação refere-se aos valores simbólicos e culturais evocados além da descrição literal.',
            },
          ],
          personalNotes: '',
          completed: false,
          mastery: 'em_andamento',
        },
        {
          id: 'les-com-historia',
          title: 'História da Publicidade: Do Rádio e Cinema à Televisão e Internet',
          durationMinutes: 45,
          learnContent:
            'Cada meio de comunicação reinventou a linguagem publicitária:\n\n• Cartazes e imprensa (séc. XIX–início XX): ilustração, tipografia expressiva e slogans memoráveis.\n• Rádio (anos 1920–1940): força da voz, jingles musicais e patrocínio de radionovelas.\n• Televisão e Cinema (a partir dos anos 1950): explosão da "Revolução Criativa" (duplas de redação e direção de arte), narrativas audiovisuais de 30 segundos e humor como marca da publicidade brasileira.\n• Internet e Redes Digitais (anos 2000+): segmentação algorítmica, cultura de influenciadores e fronteiras cada vez mais borradas entre entretenimento, opinião pessoal e anúncio.',
          observePrompt:
            'Compare mentalmente um comercial clássico de TV com uma publicidade feita hoje por um criador em vídeo vertical: o que mudou na direção de arte e na sensação de intimidade?',
          resources: [],
          exercises: [
            {
              id: 'ex-c-hist-1',
              kind: 'aberta',
              prompt: 'Por que ficou mais difícil distinguir conteúdo espontâneo de publicidade na era dos influenciadores digitais?',
            },
          ],
          personalNotes: '',
          completed: false,
          mastery: 'para_revisar',
        },
      ],
    },
    {
      id: 'mod-com-2',
      title: 'Módulo 2 · Audiovisual, Storytelling, Branding e Cultura de Consumo',
      description: 'Roteiro, direção de arte, identidade de marcas, representação social e crítica ao consumismo.',
      lessons: [
        {
          id: 'les-com-story',
          title: 'Audiovisual, Roteiro, Storytelling e Direção de Arte',
          durationMinutes: 45,
          learnContent:
            'Contar histórias (storytelling) no audiovisual envolve conflito, ponto de vista, ritmo de montagem, som e direção de arte — não apenas "vender uma mensagem". Um bom roteiro mostra em vez de explicar tudo em voz alta.\n\nA direção de arte escolhe cenários, figurinos, tipografia e paleta cromática para que cada quadro sustente a atmosfera emocional da história — o mesmo princípio que une cinema, videoclipes musicais, revistas editoriais e campanhas icônicas.',
          observePrompt:
            'Assista a um videoclipe ou trailer de filme com o som desligado por 30 segundos e observe o que a direção de arte e a montagem já comunicam sozinhas.',
          resources: [],
          exercises: [
            {
              id: 'ex-c-st-1',
              kind: 'aberta',
              prompt: 'Descreva uma campanha, abertura de série ou videoclipe cuja direção de arte chamou sua atenção e diga quais elementos visuais construíram o clima.',
            },
          ],
          personalNotes: '',
          completed: false,
          mastery: 'para_revisar',
        },
        {
          id: 'les-com-consumo',
          title: 'Branding, Cultura de Consumo, Consumismo e Representação Social',
          durationMinutes: 45,
          learnContent:
            'Estudar branding criticamente significa compreender como marcas constroem identidade, memória e repertório simbólico — e também perceber como a cultura de consumo frequentemente associa autoestima e pertencimento à compra contínua (consumismo).\n\nOutro eixo fundamental é a representação social: quem aparece como protagonista, padrão de beleza ou autoridade na mídia e na publicidade? Observar a evolução (e as limitações) dessa representação nas últimas décadas ajuda a ler mídia e cultura popular com lucidez e empatia.',
          observePrompt:
            'Na próxima vez que sentir vontade impulsiva de comprar algo após ver nas redes, pause 10 segundos e pergunte: "Estou desejando o objeto em si ou a narrativa visual ao redor dele?"',
          resources: [],
          exercises: [
            {
              id: 'ex-c1-2',
              kind: 'proprias_palavras',
              prompt: 'Qual a diferença entre apreciar a criatividade de uma marca/campanha e ceder ao consumismo?',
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
