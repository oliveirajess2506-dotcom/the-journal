import type { Discipline } from '../../types/journal'

export const GEOPOLITICA_DISCIPLINE: Discipline = {
  id: 'geopolitica',
  name: 'Geopolítica',
  subtitle: 'Estados, fronteiras, ONU/OTAN, economia mundial, potências, regiões e leitura crítica de notícias',
  description:
    'Formação completa para ler o mundo atual com clareza e independência: Estados, nações, sistemas políticos, organizações internacionais, potências globais, América Latina, Europa, Oriente Médio e método rigoroso para diferenciar fatos, interpretações e opiniões.',
  accentColor: '#3E6053',
  category: 'geopolitica',
  tags: ['ONU', 'OTAN', 'Potências Globais', 'Oriente Médio', 'América Latina', 'Atualidades'],
  generalNotes: '',
  booksAndReferences: [
    { id: 'ref-geo-1', title: 'Prisioneiros da Geografia — Tim Marshall', kind: 'livro', note: 'Introdução clara sobre geografia e estratégia (ler criticamente evitando determinismo geográfico).' },
    { id: 'ref-geo-2', title: 'Nações Unidas Brasil (ONU)', kind: 'site', url: 'https://brasil.un.org', note: 'Documentos, relatórios e dados oficiais multilaterais.' },
    { id: 'ref-geo-3', title: 'BBC News Mundo / Internacional', kind: 'site', url: 'https://www.bbc.com/portuguese', note: 'Cobertura internacional contextualizada em português.' },
  ],
  modules: [
    {
      id: 'mod-geo-1',
      title: 'Módulo 1 · Fundamentos: Estados, Sistemas Políticos e Organizações',
      description: 'Os pilares do sistema internacional moderno.',
      lessons: [
        {
          id: 'les-geo-1',
          title: 'Estados, Nações, Soberania e Fronteiras',
          durationMinutes: 40,
          learnContent:
            'Em Geopolítica, "Estado" designa a instituição político-jurídica soberana sobre um território com governo e população; "nação" refere-se a um grupo humano unido por laços históricos, culturais ou linguísticos. Nem todo Estado abriga uma única nação (ex.: Espanha, Canadá, Bélgica), e existem nações sem Estado próprio (como o povo curdo).\n\nFronteiras raramente são apenas linhas naturais: são resultado de tratados, guerras, colonizações e acordos diplomáticos — entender isso esclarece disputas territoriais contemporâneas.',
          factsVsInterpretations:
            'Fato histórico: o modelo moderno de Estado soberano consolidou-se na Europa a partir da Paz de Vestfália (1648).',
          observePrompt:
            'Ao ouvir falar de movimentos separatistas ou disputas de fronteira no noticiário, identifique se o conflito envolve soberania estatal, identidade nacional ou recursos naturais.',
          resources: [{ id: 'res-g1', title: 'ONU Brasil', kind: 'site', url: 'https://brasil.un.org' }],
          exercises: [
            {
              id: 'ex-g1-1',
              kind: 'multipla_escolha',
              prompt: 'Qual a diferença principal entre Estado e Nação?',
              options: [
                'Estado é a estrutura político-jurídica soberana com território e governo; Nação é uma comunidade com laços culturais/históricos compartilhados.',
                'São sempre exatamente sinônimos em todos os países.',
                'Nação refere-se apenas ao poder militar de um país.',
              ],
              correctOptionIndex: 0,
              explanation: 'Muitos Estados são multinacionais e algumas nações distribuem-se por mais de um Estado.',
            },
          ],
          personalNotes: '',
          completed: false,
          mastery: 'em_andamento',
        },
        {
          id: 'les-geo-sistemas',
          title: 'Sistemas Políticos: Democracias, Parlamentarismo, Presidencialismo e Regimes Autoritários',
          durationMinutes: 40,
          learnContent:
            'Para compreender a política externa de diferentes países, ajuda conhecer como o poder é organizado internamente:\n\n• Presidencialismo (ex.: Brasil, EUA): o presidente é chefe de Estado e de governo, eleito por mandato fixo.\n• Parlamentarismo (ex.: Reino Unido, Alemanha, Japão): o chefe de governo (primeiro-ministro) depende da maioria no Parlamento; o chefe de Estado pode ser um presidente ou monarca constitucional.\n• Regimes autoritários ou de partido único: concentram poder sem alternância eleitoral livre nem plena independência judicial ou de imprensa.',
          observePrompt:
            'Ao ler sobre eleições na Europa, observe por que um primeiro-ministro pode cair antes do fim da legislatura quando perde apoio no Parlamento.',
          resources: [],
          exercises: [
            {
              id: 'ex-g-sis-1',
              kind: 'proprias_palavras',
              prompt: 'Qual a diferença prática entre presidencialismo e parlamentarismo em momentos de crise política?',
            },
          ],
          personalNotes: '',
          completed: false,
          mastery: 'para_revisar',
        },
        {
          id: 'les-geo-onu-otan',
          title: 'Relações Internacionais, ONU, OTAN e Blocos Regionais',
          durationMinutes: 45,
          learnContent:
            'Depois da Segunda Guerra Mundial, o mundo tentou criar regras coletivas para evitar novas guerras globais:\n\n• ONU (1945): fórum multilateral com 193 Estados-membros; possui Assembleia Geral e Conselho de Segurança (com 5 membros permanentes com poder de veto: EUA, Reino Unido, França, Rússia e China), além de agências como OMS, UNESCO e ACNUR.\n• OTAN (1949): aliança militar defensiva do Atlântico Norte (artigo 5º: um ataque contra um membro é considerado ataque contra todos).\n• Blocos e fóruns econômicos: União Europeia, Mercosul, G7, G20 e BRICS.',
          factsVsInterpretations:
            'Fato: o poder de veto dos 5 membros permanentes no Conselho de Segurança da ONU reflete o equilíbrio de forças de 1945. Debate atual: países como Brasil, Índia e nações africanas defendem reforma do Conselho.',
          observePrompt:
            'Da próxima vez que vir a sigla ONU, OTAN, G20 ou BRICS em uma reportagem, note qual é o objetivo real daquela instituição (diplomático, militar ou econômico).',
          resources: [],
          exercises: [
            {
              id: 'ex-g-onu-1',
              kind: 'multipla_escolha',
              prompt: 'Qual é o papel específico da OTAN (NATO)?',
              options: [
                'Aliança militar defensiva criada em 1949 entre países da América do Norte e Europa.',
                'Agência da ONU responsável por patrimônio cultural.',
                'Banco central da América Latina.',
              ],
              correctOptionIndex: 0,
              explanation: 'A OTAN é uma aliança de defesa coletiva regional, distinta da ONU.',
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
      title: 'Módulo 2 · Economia Mundial e Potências Globais',
      description: 'Comércio, energia, rotas marítimas, tecnologia e a dinâmica entre EUA, China e Rússia.',
      lessons: [
        {
          id: 'les-geo-economia',
          title: 'Economia Mundial, Cadeias Globais, Energia e Rotas Marítimas',
          durationMinutes: 45,
          learnContent:
            'A maior parte do comércio físico mundial circula pelo mar, passando por gargalos geográficos estratégicos ("chokepoints"): Canal de Suez, Estreito de Ormuz (petróleo), Estreito de Malaca (Ásia) e Canal do Panamá.\n\nNo século XXI, a economia mundial também depende criticamente de energia (petróleo, gás e transição renovável), alimentos/fertilizantes e cadeias de alta tecnologia — especialmente semicondutores (chips) e minerais críticos como lítio e terras raras.',
          observePrompt:
            'Observe como um bloqueio ou crise em um único estreito marítimo afeta fretes e preços no mundo inteiro em poucos dias.',
          resources: [],
          exercises: [
            {
              id: 'ex-g-eco-1',
              kind: 'proprias_palavras',
              prompt: 'Por que estreitos marítimos como Suez e Malaca são tão relevantes para a economia global?',
            },
          ],
          personalNotes: '',
          completed: false,
          mastery: 'para_revisar',
        },
        {
          id: 'les-geo-potencias',
          title: 'Estados Unidos, China e Rússia no Tabuleiro Contemporâneo',
          durationMinutes: 45,
          learnContent:
            '• Estados Unidos: liderança financeira (dólar), militar, universitária e tecnológica, sustentada por ampla rede de alianças na Europa e no Indo-Pacífico.\n• China: ascensão industrial e comercial histórica desde as reformas iniciadas no fim dos anos 1970, investimentos globais em infraestrutura e disputa tecnológica de ponta com os EUA.\n• Rússia: maior território do planeta, peso estratégico em gás/petróleo/grãos e arsenal nuclear, buscando manter zona de influência no espaço pós-soviético.',
          factsVsInterpretations:
            'Interpretações em debate: cientistas políticos discutem se o século XXI caminha para um mundo multipolar (vários polos relevantes, incluindo União Europeia e Índia) ou para uma nova competição bipolar EUA–China.',
          observePrompt:
            'Repare em quantos produtos ao seu redor combinam design/software americano e manufatura asiática: competição e interdependência coexistem.',
          resources: [],
          exercises: [
            {
              id: 'ex-g-pot-1',
              kind: 'aberta',
              prompt: 'Por que a relação entre Estados Unidos e China hoje é descrita ao mesmo tempo como competição estratégica e interdependência econômica?',
            },
          ],
          personalNotes: '',
          completed: false,
          mastery: 'para_revisar',
        },
      ],
    },
    {
      id: 'mod-geo-3',
      title: 'Módulo 3 · Regiões do Mundo: Europa, América Latina e Oriente Médio',
      description: 'Contextos históricos e desafios atuais de três regiões essenciais.',
      lessons: [
        {
          id: 'les-geo-europa',
          title: 'Europa e União Europeia: Integração, Cultura e Desafios',
          durationMinutes: 40,
          learnContent:
            'Após séculos de guerras culminando em 1945, países europeus construíram o projeto mais profundo de integração regional da história: a União Europeia (mercado comum, livre circulação no Espaço Schengen e moeda única Euro em parte dos membros).\n\nHoje o continente equilibra enorme peso cultural, diplomático e regulatório com desafios como envelhecimento populacional, segurança energética, imigração e segurança regional após a invasão da Ucrânia pela Rússia em 2022.',
          observePrompt:
            'Observe como decisões regulatórias da União Europeia (como privacidade de dados ou regras ambientais para moda) acabam influenciando padrões no mundo todo.',
          resources: [],
          exercises: [
            {
              id: 'ex-g-eur-1',
              kind: 'proprias_palavras',
              prompt: 'Qual foi o objetivo histórico original que motivou a criação da integração europeia após 1945?',
            },
          ],
          personalNotes: '',
          completed: false,
          mastery: 'para_revisar',
        },
        {
          id: 'les-geo-latam',
          title: 'América Latina e o Papel Estratégico do Brasil',
          durationMinutes: 40,
          learnContent:
            'A América Latina destaca-se como região sem armas nucleares, rica em biodiversidade (Amazônia), água doce, produção agrícola e minerais essenciais para a transição energética (lítio, cobre, nióbio). Ao mesmo tempo, enfrenta desafios estruturais de desigualdade, instabilidade econômica e baixa integração física entre países vizinhos.\n\nO Brasil, pela dimensão territorial, diplomacia tradicionalmente multilateral e peso ambiental/agrícola, ocupa posição singular no diálogo tanto com EUA e Europa quanto com China e o Sul Global.',
          observePrompt:
            'Observe notícias sobre clima, comércio agrícola ou Mercosul: note como o Brasil negocia simultaneamente com múltiplos blocos.',
          resources: [],
          exercises: [
            {
              id: 'ex-g-lat-1',
              kind: 'aberta',
              prompt: 'Quais vantagens estratégicas o Brasil possui na geopolítica do século XXI e quais desafios internos limitam esse potencial?',
            },
          ],
          personalNotes: '',
          completed: false,
          mastery: 'para_revisar',
        },
        {
          id: 'les-geo-regioes',
          title: 'Oriente Médio: Encruzilhada Histórica, Religiões e Conflitos',
          durationMinutes: 45,
          learnContent:
            'O Oriente Médio liga África, Ásia e Europa, abriga grandes reservas energéticas e locais sagrados para o judaísmo, o cristianismo e o islã. Grande parte das fronteiras atuais foi desenhada por potências europeias após o colapso do Império Otomano na Primeira Guerra Mundial.\n\nEstudar a região exige cuidado histórico e humanidade: diferenciar árabes de persas (Irã) e turcos, conhecer a distinção básica entre ramos do islã (sunismo e xiismo) e compreender a complexidade histórica do conflito israelense-palestino sem reducionismos.',
          factsVsInterpretations:
            'Regra de ouro ao ler sobre o Oriente Médio: evite explicações simplistas de "bem contra mal" e busque sempre contexto histórico, fontes plurais e distinção entre governos e populações civis.',
          observePrompt:
            'Ao ler sobre o Oriente Médio, localize o país no mapa e verifique quem são seus vizinhos e qual sua língua/história principal.',
          resources: [],
          exercises: [
            {
              id: 'ex-g-om-1',
              kind: 'proprias_palavras',
              prompt: 'Por que diferenciar governos, grupos políticos e populações civis é indispensável ao analisar conflitos internacionais?',
            },
          ],
          personalNotes: '',
          completed: false,
          mastery: 'para_revisar',
        },
      ],
    },
    {
      id: 'mod-geo-4',
      title: 'Módulo 4 · Soft Power e Análise Crítica de Atualidades',
      description: 'Cultura como influência internacional e método prático para ler notícias sem cair em ruído.',
      lessons: [
        {
          id: 'les-geo-softpower',
          title: 'Soft Power: Como Cultura Pop, Moda, Cinema e Idiomas Moldam o Mundo',
          durationMinutes: 40,
          learnContent:
            'Cunhado pelo cientista político Joseph Nye, o termo "soft power" (poder brando) descreve a capacidade de um país atrair e influenciar outros pela cultura, valores, ciência, cinema, música, gastronomia e moda — sem uso de força militar.\n\nExemplos visíveis no cotidiano: Hollywood e música pop americana, alta-costura e gastronomia francesa, a onda sul-coreana Hallyu (K-pop, K-dramas e cinema), animes japoneses e a música/futebol brasileiros.',
          observePrompt:
            'Olhe para as séries, músicas e marcas que você consome numa semana comum: de quais países elas vêm e qual imagem daqueles lugares constroem?',
          resources: [],
          exercises: [
            {
              id: 'ex-g-sp-1',
              kind: 'aberta',
              prompt: 'Dê um exemplo concreto de soft power que você observa hoje na cultura pop (música, séries ou moda).',
            },
          ],
          personalNotes: '',
          completed: false,
          mastery: 'para_revisar',
        },
        {
          id: 'les-geo-noticias',
          title: 'Oficina de Atualidades: Separando Fatos, Interpretações e Opiniões',
          durationMinutes: 40,
          learnContent:
            'Diante do excesso de manchetes alarmistas em redes sociais, use um filtro simples em 4 passos para ler qualquer notícia internacional com serenidade:\n\n1. Quem é a fonte original? (Agência de notícias, documento oficial, reportagem em campo ou apenas opinião de rede social?)\n2. Qual é o FATO verificável? (O que aconteceu, quando e onde.)\n3. Qual é a INTERPRETAÇÃO? (Como o analista explica as causas ou consequências.)\n4. Qual é a OPINIÃO? (Juízo de valor de quem escreve — legítimo, desde que identificado como opinião!)',
          observePrompt:
            'Escolha uma notícia internacional desta semana e teste esse filtro em 4 passos no exercício abaixo.',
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
