import type { Discipline } from '../../types/journal'

export const HISTORIA_DISCIPLINE: Discipline = {
  id: 'historia-geral',
  name: 'História Geral',
  subtitle: 'Trilha cronológica completa: Pré-História, Antiguidade, Idade Média, Brasil, Europa e Século XX',
  description:
    'Formação cronológica e contextualizada para entender o mundo sem decorar datas soltas: Pré-História, Egito, Mesopotâmia, Grécia, Roma, Idade Média, Renascimento, Expansões, Iluminismo, Revoluções, História do Brasil, Europa, Imperialismo, Guerras Mundiais, Guerra Fria e contemporaneidade.',
  accentColor: '#9A7079',
  category: 'historia',
  tags: ['Antiguidade', 'Idade Média', 'Renascimento', 'Brasil', 'Guerras Mundiais', 'Guerra Fria'],
  generalNotes: '',
  booksAndReferences: [
    { id: 'ref-hist-1', title: 'A Era dos Extremos — Eric Hobsbawm', kind: 'livro', note: 'Síntese clássica sobre o século XX (1914–1991), sob perspectiva historiográfica marxista.' },
    { id: 'ref-hist-2', title: 'História do Brasil — Boris Fausto', kind: 'livro', note: 'Referência acessível e rigorosa sobre a formação histórica brasileira.' },
    { id: 'ref-hist-3', title: 'World History Encyclopedia', kind: 'site', url: 'https://www.worldhistory.org', note: 'Artigos revisados, mapas e linhas do tempo históricas.' },
    { id: 'ref-hist-4', title: 'Arquivo Nacional do Brasil', kind: 'site', url: 'https://www.gov.br/arquivonacional', note: 'Fontes primárias e documentos históricos brasileiros.' },
  ],
  modules: [
    {
      id: 'mod-hist-1',
      title: 'Módulo 1 · Pré-História e Antiguidade',
      description: 'Da Revolução Neolítica às civilizações do Crescente Fértil, Egito, Grécia e Império Romano.',
      lessons: [
        {
          id: 'les-hist-1',
          title: 'Pré-História, Revolução Neolítica e Fontes Históricas',
          durationMinutes: 40,
          learnContent:
            'Durante a maior parte da existência humana (Paleolítico), grupos humanos viveram como caçadores-coletores nômades, desenvolvendo ferramentas de pedra, domínio do fogo e arte rupestre. Por volta de 10.000 a.C., a Revolução Neolítica introduziu agricultura, domesticação de animais e aldeias sedentárias.\n\nNo estudo histórico rigoroso, distinguimos fontes primárias (vestígios arqueológicos, cartas, leis e objetos da própria época) de fontes secundárias (interpretações feitas posteriormente por historiadores).',
          factsVsInterpretations:
            'Debate historiográfico: o termo "Pré-História" nasceu no século XIX associando história apenas à escrita; hoje historiadores reforçam que povos sem escrita também produzem memória, cultura e história.',
          observePrompt:
            'Ao visitar um museu ou olhar uma reportagem arqueológica, pergunte: qual vestígio material serviu de prova primária para essa conclusão?',
          resources: [{ id: 'res-h1', title: 'World History Encyclopedia', kind: 'site', url: 'https://www.worldhistory.org' }],
          exercises: [
            {
              id: 'ex-h1-1',
              kind: 'multipla_escolha',
              prompt: 'Qual exemplo representa uma fonte histórica primária?',
              options: [
                'Um livro didático atual sobre o Egito Antigo.',
                'Uma carta pessoal ou inscrição em pedra produzida no período investigado.',
                'Um vídeo-ensaio moderno na internet.',
              ],
              correctOptionIndex: 1,
              explanation: 'Fontes primárias são documentos ou vestígios produzidos diretamente na época estudada.',
            },
          ],
          personalNotes: '',
          completed: false,
          mastery: 'em_andamento',
        },
        {
          id: 'les-hist-meso-egito',
          title: 'Mesopotâmia e Egito Antigo: Rios, Escrita e Primeiros Impérios',
          durationMinutes: 45,
          learnContent:
            'Entre os rios Tigre e Eufrates (Mesopotâmia — sumérios, acádios, babilônios e assírios) e às margens do rio Nilo (Egito), a agricultura irrigada permitiu excedentes, cidades complexas, arquitetura monumental e escrita.\n\nNa Mesopotâmia surgiu a escrita cuneiforme em tábuas de argila e compilações legais como o Código de Hamurabi (séc. XVIII a.C.). No Egito, o Estado unificado sob o faraó produziu escrita hieroglífica, pirâmides, medicina avançada para a época e uma longa continuidade cultural de cerca de três milênios — dialogando diretamente com o pano de fundo histórico do Antigo Testamento.',
          observePrompt:
            'Compare a geografia da Mesopotâmia e do Egito no Atlas da Biblioteca Bíblica para enxergar por que Canaã ficava exatamente no corredor entre essas duas potências.',
          resources: [],
          exercises: [
            {
              id: 'ex-h-me-1',
              kind: 'proprias_palavras',
              prompt: 'Por que a presença dos rios Nilo, Tigre e Eufrates foi decisiva para o surgimento das primeiras grandes civilizações?',
            },
          ],
          personalNotes: '',
          completed: false,
          mastery: 'para_revisar',
        },
        {
          id: 'les-hist-grecia-roma',
          title: 'Grécia Antiga e Império Romano: Pólis, Filosofia e Direito',
          durationMinutes: 45,
          learnContent:
            'A Grécia Antiga organizou-se em cidades-Estado (pólis) autônomas como Atenas e Esparta. Atenas desenvolveu a democracia direta (restrita a homens adultos cidadãos, excluindo mulheres, estrangeiros e escravizados), além do teatro e da filosofia clássica (Sócrates, Platão, Aristóteles). Com Alexandre, o Grande, a cultura grega difundiu-se pelo Mediterrâneo e Oriente Próximo (helenismo).\n\nRoma evoluiu de monarquia a república e império (a partir de Augusto, em 27 a.C.), criando malha viária, direito escrito, aquedutos e a Pax Romana — cenário direto do Novo Testamento e matriz das línguas neolatinas (incluindo português e francês).',
          observePrompt:
            'Identifique em praças, livros ou termos cotidianos ("senado", "república", "teatro", "filosofia") heranças diretas da Antiguidade Clássica.',
          resources: [],
          exercises: [
            {
              id: 'ex-h-gr-1',
              kind: 'proprias_palavras',
              prompt: 'Quais eram as principais limitações da democracia ateniense antiga em comparação às democracias contemporâneas?',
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
      title: 'Módulo 2 · Idade Média, Renascimento e Expansões Marítimas',
      description: 'Mil anos de transformações medievais, o humanismo renascentista e a conexão atlântica.',
      lessons: [
        {
          id: 'les-hist-media-ren',
          title: 'Idade Média: Feudalismo, Universidades e Mundo Islâmico',
          durationMinutes: 45,
          learnContent:
            'A Idade Média (da queda do Império Romano do Ocidente em 476 d.C. ao século XV) foi muito mais diversa do que o clichê de "idade das trevas". Na Europa Ocidental, consolidaram-se o feudalismo, os mosteiros que preservaram manuscritos antigos, as catedrais góticas e as primeiras universidades (Bolonha, Paris, Oxford).\n\nSimultaneamente, o Império Bizantino preservava a herança greco-romana no Oriente e o mundo islâmico medieval vivia grande florescimento científico, matemático (álgebra, algarismos indo-arábicos), médico e filosófico — ponte fundamental que devolveu textos de Aristóteles à Europa.',
          factsVsInterpretations:
            'Debate historiográfico: a expressão "Idade das Trevas" foi uma construção polêmica de renascentistas e iluministas; historiadores modernos abandonaram essa visão simplista.',
          observePrompt:
            'Repare em como a estrutura de faculdades e graus acadêmicos universitários que usamos hoje nasceu exatamente na Idade Média.',
          resources: [],
          exercises: [
            {
              id: 'ex-h-med-1',
              kind: 'multipla_escolha',
              prompt: 'Qual acontecimento desmente o estereótipo de que a Idade Média foi apenas estagnação intelectual?',
              options: [
                'O surgimento das primeiras universidades europeias e o avanço científico no mundo islâmico medieval.',
                'A invenção da internet na Europa medieval.',
                'O fim definitivo de todas as cidades europeias.',
              ],
              correctOptionIndex: 0,
              explanation: 'Universidades, arquitetura gótica, traduções e avanços em matemática/medicina marcaram intensamente o período.',
            },
          ],
          personalNotes: '',
          completed: false,
          mastery: 'para_revisar',
        },
        {
          id: 'les-hist-renascimento',
          title: 'Renascimento Cultural, Reforma e Prensa de Gutenberg',
          durationMinutes: 45,
          learnContent:
            'Entre os séculos XIV e XVI, começando em cidades mercantis italianas como Florença e Veneza, o Renascimento valorizou o humanismo, o estudo das línguas clássicas, a anatomia e a perspectiva linear na pintura (Leonardo da Vinci, Michelangelo, Rafael).\n\nPor volta de 1450, a prensa de tipos móveis de Johannes Gutenberg revolucionou a circulação do conhecimento, reduzindo drasticamente o custo dos livros — fator crucial tanto para o avanço científico quanto para a rápida difusão da Reforma Protestante no século XVI e das traduções bíblicas em línguas populares.',
          observePrompt:
            'Ao olhar uma pintura renascentista (ex.: no acervo do MASP), repare como as linhas arquitetônicas convergem para um ponto de fuga — técnica de profundidade usada até hoje em fotografia.',
          resources: [],
          exercises: [
            {
              id: 'ex-h-mr-1',
              kind: 'aberta',
              prompt: 'Por que a prensa de Gutenberg é frequentemente comparada à revolução da internet em impacto cultural?',
            },
          ],
          personalNotes: '',
          completed: false,
          mastery: 'para_revisar',
        },
        {
          id: 'les-hist-expansoes',
          title: 'Expansões Marítimas e a Primeira Globalização Atlântica',
          durationMinutes: 45,
          learnContent:
            'Nos séculos XV e XVI, impulsionados pela busca de rotas comerciais para as especiarias da Ásia, avanços náuticos (caravela, astrolábio, bússola) e centralização monárquica, Portugal e Espanha lançaram-se ao Atlântico e ao Índico.\n\nA chegada europeia às Américas (1492) e ao Brasil (1500) inaugurou uma conexão planetária sem precedentes — marcada pela troca biológica de alimentos e culturas, mas também por violência colonial, dizimação de povos indígenas por guerras e epidemias e pela tragédia do tráfico transatlântico de milhões de africanos escravizados.',
          observePrompt:
            'Pense nos alimentos da mesa cotidiana brasileira (mandioca, café, cana-de-açúcar, tomate, batata): cada um conta uma parte desse encontro entre continentes.',
          resources: [],
          exercises: [
            {
              id: 'ex-h-exp-1',
              kind: 'proprias_palavras',
              prompt: 'Por que historiadores preferem falar em "encontro/conquista" em vez de "descoberta" ao tratar da chegada europeia às Américas?',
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
      title: 'Módulo 3 · Iluminismo, Revoluções, Brasil e Século XIX',
      description: 'Direitos, industrialização, formação histórica do Brasil e imperialismo europeu.',
      lessons: [
        {
          id: 'les-hist-iluminismo',
          title: 'Iluminismo, Revolução Industrial e Revolução Francesa',
          durationMinutes: 50,
          learnContent:
            'O Iluminismo (séc. XVII–XVIII) questionou o absolutismo e propôs liberdade de pensamento, separação dos poderes (Montesquieu) e direitos individuais (Locke, Rousseau, Voltaire). Essas ideias inspiraram a Independência dos EUA (1776) e a Revolução Francesa (1789), que proclamou a Declaração dos Direitos do Homem e do Cidadão.\n\nParalelamente, na Inglaterra da segunda metade do século XVIII, a Revolução Industrial mecanizou a produção têxtil com máquinas a vapor, transformando cidades, trabalho assalariado, transportes e a própria indústria da moda.',
          observePrompt:
            'Conecte este tema com Moda: foi a mecanização têxtil da Revolução Industrial que tornou tecidos muito mais acessíveis no século XIX.',
          resources: [],
          exercises: [
            {
              id: 'ex-h-ilu-1',
              kind: 'multipla_escolha',
              prompt: 'Qual setor produtivo liderou a primeira fase da Revolução Industrial na Inglaterra?',
              options: ['Indústria têxtil (algodão e fiação mecânica)', 'Indústria de aviação', 'Informática'],
              correctOptionIndex: 0,
              explanation: 'Teares mecânicos e máquinas a vapor na indústria têxtil inauguraram a industrialização moderna.',
            },
          ],
          personalNotes: '',
          completed: false,
          mastery: 'para_revisar',
        },
        {
          id: 'les-hist-brasil-rev',
          title: 'História do Brasil: Colônia, Império e Abolição Tardia',
          durationMinutes: 50,
          learnContent:
            'Durante o período colonial (1500–1822), a economia brasileira estruturou-se em grandes ciclos exportadores (açúcar no Nordeste, ouro e diamantes em Minas Gerais, pecuária) sustentados pelo trabalho escravizado indígena e, majoritariamente, africano.\n\nA transferência da corte portuguesa para o Rio de Janeiro em 1808 (fugindo de Napoleão) transformou a colônia em sede do império e preparou a Independência em 1822. Ao longo do Império (D. Pedro I e D. Pedro II), o café assumiu liderança econômica e o Brasil foi o último país das Américas a abolir oficialmente a escravidão (Lei Áurea, 1888), seguido pela Proclamação da República em 1889.',
          observePrompt:
            'Observe como a arquitetura, a música e a culinária brasileiras carregam diretamente a fusão indígena, africana e portuguesa construída nesses séculos.',
          resources: [{ id: 'res-h2', title: 'Arquivo Nacional do Brasil', kind: 'site', url: 'https://www.gov.br/arquivonacional' }],
          exercises: [
            {
              id: 'ex-h-br-1',
              kind: 'proprias_palavras',
              prompt: 'Por que a vinda da família real portuguesa em 1808 foi um ponto de virada para a independência do Brasil?',
            },
          ],
          personalNotes: '',
          completed: false,
          mastery: 'para_revisar',
        },
        {
          id: 'les-hist-europa-imp',
          title: 'Europa no Século XIX, Nacionalismos e Imperialismo',
          durationMinutes: 45,
          learnContent:
            'O século XIX europeu foi marcado pelas guerras napoleônicas, unificações tardias da Itália (1861) e da Alemanha (1871), avanço ferroviário, surgimento da fotografia e da alta-costura em Paris, além da ascensão dos movimentos operários.\n\nNa reta final do século, as potências industriais europeias disputaram matérias-primas e mercados por meio do Imperialismo — culminando na Conferência de Berlim (1884–1885), que partilhou o continente africano traçando fronteiras artificiais sem respeitar povos locais, cujas consequências geopolíticas perduram até hoje.',
          observePrompt:
            'Olhe um mapa político da África e note diversas fronteiras em linhas retas: muitas resultam diretamente da partilha imperialista do século XIX.',
          resources: [],
          exercises: [
            {
              id: 'ex-h-imp-1',
              kind: 'aberta',
              prompt: 'Como o imperialismo do século XIX ajudou a acumular as tensões que desembocaram na Primeira Guerra Mundial?',
            },
          ],
          personalNotes: '',
          completed: false,
          mastery: 'para_revisar',
        },
      ],
    },
    {
      id: 'mod-hist-4',
      title: 'Módulo 4 · Século XX e História Contemporânea',
      description: 'Primeira e Segunda Guerras Mundiais, Guerra Fria, Brasil contemporâneo e mundo pós-1991.',
      lessons: [
        {
          id: 'les-hist-2',
          title: 'Primeira Guerra Mundial (1914–1918), Revolução Russa e Crise de 1929',
          durationMinutes: 50,
          learnContent:
            'A combinação de imperialismo, corrida armamentista, nacionalismos e alianças rígidas (Tríplice Entente × Tríplice Aliança) transformou o assassinato do arquiduque Francisco Ferdinando em Sarajevo (1914) na Primeira Guerra Mundial — uma guerra industrial de trincheiras que deixou milhões de mortos e derrubou quatro impérios (Alemão, Austro-Húngaro, Otomano e Russo).\n\nEm 1917, a Revolução Russa levou os bolcheviques ao poder e originou a URSS. Nos anos 1920, a euforia econômica americana ruiu no Crash da Bolsa de Nova York (1929), desencadeando a Grande Depressão mundial e abrindo terreno para o extremismo político na Europa.',
          observePrompt:
            'Conecte este período com Moda (Anos 1920 e 1930): veja como o pós-guerra e depois a crise de 1929 alteraram trabalho feminino e vestuário.',
          resources: [],
          exercises: [
            {
              id: 'ex-h2-1',
              kind: 'proprias_palavras',
              prompt: 'Como o fim da Primeira Guerra Mundial e a crise de 1929 criaram condições para a ascensão de regimes autoritários na Europa?',
            },
          ],
          personalNotes: '',
          completed: false,
          mastery: 'para_revisar',
        },
        {
          id: 'les-hist-ww2',
          title: 'Segunda Guerra Mundial (1939–1945) e o Holocausto',
          durationMinutes: 50,
          learnContent:
            'A ascensão do fascismo na Itália e do nazismo na Alemanha sob Adolf Hitler, somada ao expansionismo japonês na Ásia, desencadeou a Segunda Guerra Mundial com a invasão da Polônia em setembro de 1939. O conflito envolveu todas as grandes potências (Eixo × Aliados), matou dezenas de milhões de civis e militares e incluiu o Holocausto (Shoah) — o extermínio industrializado e sistemático de cerca de seis milhões de judeus, além de ciganos, pessoas com deficiência e opositores políticos.\n\nO conflito encerrou-se em 1945 na Europa (maio) e no Pacífico (agosto, após as bombas atômicas em Hiroshima e Nagasaki), inaugurando a ONU e os julgamentos de Nuremberg.',
          observePrompt:
            'Abra o nó "Segunda Guerra Mundial" no Mapa de Conexões para explorar os elos com geopolítica, cinema, moda e fotografia.',
          resources: [],
          exercises: [
            {
              id: 'ex-h-ww2-1',
              kind: 'aberta',
              prompt: 'Por que a Declaração Universal dos Direitos Humanos (1948) só pode ser plenamente entendida como resposta direta aos horrores da Segunda Guerra Mundial?',
            },
          ],
          personalNotes: '',
          completed: false,
          mastery: 'para_revisar',
        },
        {
          id: 'les-hist-gf',
          title: 'Guerra Fria, Brasil Contemporâneo e Século XXI',
          durationMinutes: 50,
          learnContent:
            'De 1947 a 1991, EUA (bloco capitalista) e URSS (bloco socialista) disputaram hegemonia global sem guerra direta entre si, mas com corrida nuclear, corrida espacial (Lua, 1969), Muro de Berlim (1961) e conflitos indiretos (Coreia, Vietnã, Afeganistão).\n\nNo Brasil, o período após 1945 alternou democracia e desenvolvimentismo (construção de Brasília em 1960, Bossa Nova), o regime militar (1964–1985, marcado por censura e violações de direitos, mas também intensa resistência cultural), a redemocratização (Constituição de 1988) e a estabilização monetária (Plano Real, 1994). No mundo pós-1991, globalização, internet e ascensão chinesa redefiniram o século XXI.',
          observePrompt:
            'Visite a Linha do Tempo Interativa na década de 1960 para ver Brasília, Tropicália, Muro de Berlim, Beatles e minissaia em perspectiva.',
          resources: [],
          exercises: [
            {
              id: 'ex-h-gf-1',
              kind: 'aberta',
              prompt: 'Qual transformação do século XX você sente que mais moldou o modo como vivemos hoje?',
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
