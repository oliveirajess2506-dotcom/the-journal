import type { Discipline } from '../../types/journal'

export const FOTOGRAFIA_DISCIPLINE: Discipline = {
  id: 'fotografia',
  name: 'Fotografia',
  subtitle: 'Do básico ao avançado: história, exposição, luz, composição, retratos, moda, editorial, eventos e edição',
  description:
    'Formação completa do olhar fotográfico: história da fotografia, câmeras e lentes, ISO, abertura, obturador, foco, composição, iluminação natural e artificial, retratos, moda, editorial, eventos, casamentos, direção de poses, direção de arte, edição e grandes mestres.',
  accentColor: '#37312F',
  category: 'fotografia',
  tags: ['Exposição', 'Composição', 'Iluminação', 'Moda & Editorial', 'Retratos', 'Edição'],
  generalNotes: '',
  booksAndReferences: [
    { id: 'ref-foto-1', title: 'Sobre Fotografia — Susan Sontag', kind: 'livro', note: 'Ensaios essenciais sobre cultura, olhar e ética da imagem.' },
    { id: 'ref-foto-2', title: 'A Câmara Clara — Roland Barthes', kind: 'livro', note: 'Reflexão poética sobre memória, studium e punctum na fotografia.' },
    { id: 'ref-foto-3', title: 'Magnum Photos Archive', kind: 'site', url: 'https://www.magnumphotos.com', note: 'Acervo mundial de fotojornalismo e fotografia autoral.' },
    { id: 'ref-foto-4', title: 'Instituto Moreira Salles (IMS) — Fotografia', kind: 'site', url: 'https://ims.com.br', note: 'Um dos maiores acervos fotográficos do Brasil.' },
  ],
  modules: [
    {
      id: 'mod-foto-1',
      title: 'Módulo 1 · História, Equipamentos e Técnica Fundamental',
      description: 'Das origens da imagem fotográfica ao domínio completo da câmera, exposição e foco.',
      lessons: [
        {
          id: 'les-foto-hist',
          title: 'História da Fotografia: Da Câmara Escura ao Sensor Digital',
          durationMinutes: 40,
          learnContent:
            'Antes mesmo da química fotográfica, pintores renascentistas já usavam a câmara escura para projetar luz. No século XIX, pioneiros como Nicéphore Niépce (primeira fotografia permanente conhecida, c. 1826), Hercule Florence no Brasil (1833), Louis Daguerre (daguerreótipo, 1839) e William Henry Fox Talbot (negativo-positivo em papel) inauguraram a era fotográfica.\n\nNo século XX, o filme 35mm compacto (como a Leica) libertou a fotografia do tripé pesado, originando o fotojornalismo moderno, a fotografia de rua e os grandes editoriais de moda em revistas como Vogue e Harper’s Bazaar. Hoje, sensores digitais e smartphones democratizaram a captura enquanto a fotografia analógica vive novo fôlego estético.',
          observePrompt:
            'Explore 3 fotografias históricas no acervo digital do IMS ou da Magnum Photos e repare na simplicidade da luz e da composição.',
          resources: [{ id: 'res-f1', title: 'Instituto Moreira Salles (IMS)', kind: 'site', url: 'https://ims.com.br' }],
          exercises: [
            {
              id: 'ex-f-hist-1',
              kind: 'proprias_palavras',
              prompt: 'Como a invenção das câmeras portáteis 35mm mudou o tipo de fotografia que era possível fazer nas ruas?',
            },
          ],
          personalNotes: '',
          completed: false,
          mastery: 'para_revisar',
        },
        {
          id: 'les-foto-equip',
          title: 'Câmeras, Lentes, Distância Focal e Uso Criativo do Celular',
          durationMinutes: 40,
          learnContent:
            'O equipamento não substitui o olhar, mas entender suas lentes ajuda a escolher a linguagem certa:\n\n• Grande angular (24mm–28mm — comum na lente principal do celular): amplia o cenário e dá sensação de espaço, mas distorce rostos se chegar muito perto.\n• Lente normal (35mm–50mm): aproxima-se da perspectiva natural do olho humano; excelente para cotidiano, editorial e retratos ambientais.\n• Teleobjetiva (85mm–135mm): comprime o fundo, valoriza proporções faciais e cria desfoque elegante para retratos e moda.\n\nCom o celular, usar a lente 2x/3x para retratos, limpar a lente antes de clicar e travar o foco/exposição já eleva drasticamente o resultado.',
          observePrompt:
            'Faça um retrato do mesmo objeto ou pessoa usando a lente 1x e depois a 2x/tele do seu equipamento (afastando-se para manter o enquadramento): note a diferença na perspectiva e no fundo.',
          resources: [],
          exercises: [
            {
              id: 'ex-f-eq-1',
              kind: 'multipla_escolha',
              prompt: 'Por que lentes em torno de 50mm a 85mm são clássicas para retratos?',
              options: [
                'Mantêm proporções faciais naturais sem distorcer nariz/testa e separam suavemente o fundo.',
                'Porque funcionam apenas no escuro total.',
                'Porque aumentam a distorção das bordas.',
              ],
              correctOptionIndex: 0,
              explanation: 'Distâncias focais médias/tele evitam a distorção de perspectiva das grandes angulares próximas ao rosto.',
            },
          ],
          personalNotes: '',
          completed: false,
          mastery: 'para_revisar',
        },
        {
          id: 'les-foto-1',
          title: 'O Triângulo da Exposição: ISO, Abertura e Velocidade do Obturador',
          durationMinutes: 45,
          learnContent:
            'Toda exposição nasce do equilíbrio entre três variáveis:\n\n1. Abertura do diafragma (f/1.8, f/4, f/11): regula entrada de luz e profundidade de campo (número f menor = mais luz e fundo mais desfocado).\n2. Velocidade do obturador (1/1000s, 1/125s, 1/15s): regula o tempo de captura (velocidades altas congelam ação; velocidades lentas criam rastro poético de movimento).\n3. ISO (100 a 3200+): sensibilidade do sensor à luz (ISO menor = imagem mais limpa; ISO alto salva cenas escuras com mais granulação).',
          factsVsInterpretations:
            'Princípio técnico objetivo: alterar 1 ponto inteiro (1 stop / EV) em qualquer um dos três pilares dobra ou reduz à metade a luz final da fotografia.',
          observePrompt:
            'Teste no modo Pro do celular ou câmera fotografar água corrente ou alguém andando com velocidade rápida vs. lenta.',
          resources: [],
          exercises: [
            {
              id: 'ex-f1-1',
              kind: 'multipla_escolha',
              prompt: 'Para um retrato com fundo suavemente desfocado, qual ajuste ajuda mais?',
              options: [
                'Abertura ampla (número f menor, como f/1.8 ou f/2.8) e distância entre o retratado e o fundo.',
                'Diafragma fechado em f/16 encostando a pessoa na parede.',
                'Aumentar o ISO ao máximo sob sol forte.',
              ],
              correctOptionIndex: 0,
              explanation: 'Aberturas amplas e maior distância até o fundo reduzem a profundidade de campo.',
            },
          ],
          personalNotes: '',
          completed: false,
          mastery: 'em_andamento',
        },
        {
          id: 'les-foto-foco',
          title: 'Foco, Profundidade de Campo e Nitidez na Prática',
          durationMinutes: 35,
          learnContent:
            'Uma foto emocionalmente forte pode ter granulação ou contraste ousado, mas perder o foco no ponto principal costuma enfraquecer o impacto.\n\n• Em retratos, o plano de foco deve estar sempre no olho mais próximo da câmera.\n• Diferencie foco simples (AF-S, ideal para cenas paradas) de foco contínuo (AF-C, ideal para pessoas em movimento, moda caminhando e eventos).\n• Para evitar fotos tremidas na mão livre, mantenha a velocidade do obturador pelo menos igual ao inverso da distância focal (ex.: para 50mm, use 1/60s ou mais rápido; para pessoas se mexendo, 1/200s+).',
          observePrompt:
            'Pratique hoje focar deliberadamente em um objeto em primeiro plano (deixando o fundo borrado) e depois inverter o foco para o fundo na mesma cena.',
          resources: [],
          exercises: [
            {
              id: 'ex-f-foco-1',
              kind: 'observacao',
              prompt: 'Como mudar o ponto de foco entre primeiro plano e fundo alterou a história contada pela mesma cena?',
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
      title: 'Módulo 2 · Composição e Domínio da Luz',
      description: 'Organização visual do quadro e leitura sensível da luz natural e artificial.',
      lessons: [
        {
          id: 'les-foto-comp',
          title: 'Composição Visual: Regra dos Terços, Linhas-Guia, Camadas e Espaço Negativo',
          durationMinutes: 45,
          learnContent:
            'Compor é decidir o que entra e o que fica de fora do retângulo:\n\n• Regra dos terços e equilíbrio assimétrico: posiciona o sujeito com dinamismo.\n• Linhas-guia (corredores, janelas, sombras, degraus): conduzem o olhar do espectador até o ponto principal.\n• Espaço negativo: grandes áreas limpas e calmas ao redor do objeto — assinatura visual de revistas editoriais minimalistas.\n• Atenção às bordas: antes de clicar, passe o olho nos quatro cantos do quadro para eliminar postes, fios ou recortes acidentais.',
          observePrompt:
            'Fotografe hoje uma cena simples usando bastante espaço negativo (uma parede lisa, céu ou mesa) deixando o assunto ocupar apenas um terço do quadro.',
          resources: [],
          exercises: [
            {
              id: 'ex-f-comp-1',
              kind: 'observacao',
              prompt: 'Descreva uma foto que você tirou aplicando espaço negativo ou linhas-guia hoje.',
            },
          ],
          personalNotes: '',
          completed: false,
          mastery: 'para_revisar',
        },
        {
          id: 'les-foto-luz-nat',
          title: 'Iluminação Natural: Janela, Golden Hour, Sombra Aberta e Contraluz',
          durationMinutes: 45,
          learnContent:
            'A luz natural é gratuita, rica e ensina mais do que qualquer equipamento caro:\n\n• Luz de janela (lateral a 45°): funciona como um softbox gigante — cria transição suave entre luz e sombra (efeito Rembrandt/editorial).\n• Golden hour (primeira hora após nascer do sol e última antes do pôr do sol): luz dourada, baixa e envolvente.\n• Sombra aberta (sob uma marquise ou árvore olhando para o céu claro): evita olheiras duras do sol do meio-dia.\n• Contraluz: desenha brilho nos cabelos e silhueta poética (compense a exposição para não escurecer demais o rosto).',
          observePrompt:
            'Faça o teste clássico em casa: fotografe o mesmo objeto perto de uma janela sob luz frontal, lateral 45° e contraluz.',
          resources: [],
          exercises: [
            {
              id: 'ex-f1-2',
              kind: 'observacao',
              prompt: 'Qual direção de luz natural (frontal, lateral ou contraluz) gerou mais profundidade e beleza no seu teste?',
            },
          ],
          personalNotes: '',
          completed: false,
          mastery: 'para_revisar',
        },
        {
          id: 'les-foto-luz-art',
          title: 'Iluminação Artificial: Flash Rebatido, Luz Contínua e Estúdio',
          durationMinutes: 40,
          learnContent:
            'Quando falta luz natural ou se busca controle total, entra a luz artificial:\n\n• Regra da suavidade: quanto maior a fonte de luz em relação ao assunto (usando softbox, sombrinha ou rebatendo o flash numa parede/teto branco), mais macias ficam as sombras.\n• Luz contínua (LED/bastão/abajur): permite enxergar exatamente onde caem as sombras antes do clique — excelente para iniciantes, retratos intimistas e still life.\n• Cuidado com temperatura de cor (Kelvin): misturar lâmpada amarela (3200K) com janela azulada (5600K) gera contrastes dramáticos se intencional, ou desequilíbrio de pele se acidental.',
          observePrompt:
            'Observe a luz de um abajur ou luminária à noite em casa: aproxime e afaste um objeto para ver como a sombra muda de dura para suave.',
          resources: [],
          exercises: [
            {
              id: 'ex-f-la-1',
              kind: 'multipla_escolha',
              prompt: 'O que deixa a luz de um flash ou LED mais suave no rosto de alguém?',
              options: [
                'Aumentar o tamanho aparente da fonte de luz (rebatendo numa parede branca ou usando difusor/softbox).',
                'Disparar o flash direto bem pequeno no rosto a longa distância.',
                'Desligar todas as luzes e aumentar o ISO.',
              ],
              correctOptionIndex: 0,
              explanation: 'Fontes grandes em relação ao sujeito envolvem o rosto e suavizam a transição entre luz e sombra.',
            },
          ],
          personalNotes: '',
          completed: false,
          mastery: 'para_revisar',
        },
      ],
    },
    {
      id: 'mod-foto-3',
      title: 'Módulo 3 · Retratos, Moda, Editorial e Eventos',
      description: 'Aplicando técnica e sensibilidade em pessoas, direção de arte e momentos reais.',
      lessons: [
        {
          id: 'les-foto-2',
          title: 'Retratos e Direção de Poses Naturais',
          durationMinutes: 45,
          learnContent:
            'A maior barreira em retratos raramente é a câmera — é o desconforto de quem está diante da lente. Para dirigir poses com elegância e naturalidade:\n\n• Substitua comandos rígidos ("sorria!") por pequenas ações ("respire fundo e solte os ombros", "caminhe devagar olhando para o lado", "toque o colarinho ou o cabelo").\n• Crie leve ângulo no corpo em relação à câmera em vez de ombros totalmente chapados.\n• Mantenha conversa calma e mostre 1 ou 2 fotos bonitas durante o ensaio para dar segurança ao retratado.',
          observePrompt:
            'Observe autorretratos ou retratos em revistas: repare na posição das mãos, do queixo e da direção do olhar.',
          resources: [],
          exercises: [
            {
              id: 'ex-f-ret-1',
              kind: 'aberta',
              prompt: 'Anote 3 comandos gentis de movimento que você usaria para deixar alguém à vontade em um retrato.',
            },
          ],
          personalNotes: '',
          completed: false,
          mastery: 'para_revisar',
        },
        {
          id: 'les-foto-moda',
          title: 'Fotografia de Moda, Editorial e Direção de Arte',
          durationMinutes: 45,
          learnContent:
            'Na fotografia de moda e editorial, roupa, cenário, beleza, luz e gestual contam juntos uma atmosfera narrativa. Antes do clique nasce o moodboard: paleta cromática, referências pictóricas ou cinematográficas, escolha de locação e ritmo da série (alternando planos abertos de silhueta, planos médios de expressão e closes de textura do tecido).',
          observePrompt:
            'Use o Laboratório Criativo do The Journal para montar um moodboard de 1 editorial fictício combinando paleta, luz e referências.',
          resources: [],
          exercises: [
            {
              id: 'ex-f2-1',
              kind: 'aberta',
              prompt: 'Crie um roteiro curto de 3 fotos (plano aberto, médio e detalhe) para um mini-editorial caseiro usando luz natural.',
            },
          ],
          personalNotes: '',
          completed: false,
          mastery: 'para_revisar',
        },
        {
          id: 'les-foto-eventos-edicao',
          title: 'Fotografia de Eventos e Casamentos: Olhar Documental e Ritmo',
          durationMinutes: 40,
          learnContent:
            'Eventos e casamentos unem três linguagens no mesmo dia: (1) narrativa documental espontânea (abraços, lágrimas, risos irrepetíveis), (2) retratos ágeis aproveitando a melhor luz disponível do local e (3) detalhes de ambientação (flores, convites, arquitetura, mesas).\n\nPreparação prática: checar previamente luz do espaço, levar baterias/cartões sobressalentes, antecipar posições-chave antes de cada momento e manter postura discreta para não interromper a emoção real.',
          observePrompt:
            'Em uma reunião familiar ou culto/evento, pratique observar expressões espontâneas das pessoas ao fundo — é ali que muitas das melhores fotografias documentais acontecem.',
          resources: [],
          exercises: [
            {
              id: 'ex-f-ev-1',
              kind: 'proprias_palavras',
              prompt: 'Por que antecipar o momento e observar emoções secundárias (como a reação dos pais) enriquece a cobertura de um evento?',
            },
          ],
          personalNotes: '',
          completed: false,
          mastery: 'para_revisar',
        },
      ],
    },
    {
      id: 'mod-foto-4',
      title: 'Módulo 4 · Edição, Cor e Grandes Mestres da Fotografia',
      description: 'Acabamento editorial na pós-produção e repertório visual com fotógrafos históricos.',
      lessons: [
        {
          id: 'les-foto-edicao',
          title: 'Edição Fotográfica, Curvas, Cor e Coerência Visual',
          durationMinutes: 45,
          learnContent:
            'Editar não é "consertar tudo com filtro pesado", e sim revelar a intenção luminosa e cromática da imagem. Uma sequência limpa de edição (Lightroom, Darktable ou apps móveis) segue:\n\n1. Curadoria rigorosa (menos fotos excelentes valem mais que dezenas repetidas) e alinhamento de horizonte.\n2. Balanço de branco (temperatura quente/fria e matiz).\n3. Luz básica: exposição, altas luzes, sombras e curva de tons.\n4. Cor (HSL): ajustes sutis preservando naturalidade de pele e mantendo a mesma assinatura cromática em toda a série.',
          observePrompt:
            'Edite 2 fotos tiradas no mesmo dia buscando que pareçam páginas irmãs da mesma revista.',
          resources: [{ id: 'res-f-dark', title: 'Darktable (Editor RAW gratuito)', kind: 'site', url: 'https://www.darktable.org' }],
          exercises: [
            {
              id: 'ex-f-ed-1',
              kind: 'proprias_palavras',
              prompt: 'Qual a diferença entre usar um filtro pronto aleatório e construir uma edição coerente para uma série de fotos?',
            },
          ],
          personalNotes: '',
          completed: false,
          mastery: 'para_revisar',
        },
        {
          id: 'les-foto-mestres',
          title: 'Grandes Fotógrafos e Como Educar o Olhar Visual',
          durationMinutes: 45,
          learnContent:
            'Estudar livros e acervos de grandes mestres treina o olhar mais rápido que qualquer tutorial técnico:\n\n• Henri Cartier-Bresson: geometria precisa e o "instante decisivo" na rua.\n• Richard Avedon: movimento, emoção crua e retratos de moda inesquecíveis.\n• Irving Penn: minimalismo, luz de estúdio escultural e naturezas-mortas perfeitas.\n• Vivian Maier: descoberta póstuma que revelou um olhar brilhante sobre a vida urbana americana.\n• Sebastião Salgado e Claudia Andujar: fotografia documental brasileira de profundo rigor estético e compromisso humano.',
          observePrompt:
            'Escolha 1 dos fotógrafos acima, pesquise 5 obras reais dele(a) e anote no Caderno de Observações o que torna seu olhar imediatamente reconhecível.',
          resources: [{ id: 'res-f2', title: 'Magnum Photos', kind: 'site', url: 'https://www.magnumphotos.com' }],
          exercises: [
            {
              id: 'ex-f-mes-1',
              kind: 'aberta',
              prompt: 'Qual fotógrafo(a) clássico ou contemporâneo mais inspira o tipo de imagem que você gostaria de criar?',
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
