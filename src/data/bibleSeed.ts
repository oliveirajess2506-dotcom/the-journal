import type {
  BibleAtlasRegion,
  BibleBookInfo,
  BibleCrossReference,
  BibleDictionaryTerm,
  BibleState,
  BibleTheologicalReference,
} from '../types/journal'

export const BIBLE_BOOKS_CATALOG: BibleBookInfo[] = [
  // Pentateuco
  { id: 'gen', name: 'Gênesis', testament: 'AT', canonicalOrder: 1, chronologicalPeriod: 'Origens & Patriarcas', genre: 'Pentateuco / Narrativa', authorshipNote: 'Tradição atribui a Moisés; a pesquisa histórico-crítica debate fontes compiladas ao longo de séculos (Hipótese Documental e revisões posteriores).', themes: ['Criação', 'Queda', 'Aliança', 'Patriarcas'], summary: 'Relata a criação, a ruptura humana e a promessa de aliança com Abraão, Isaque, Jacó e José.' },
  { id: 'exo', name: 'Êxodo', testament: 'AT', canonicalOrder: 2, chronologicalPeriod: 'Êxodo & Sinai (c. séc. XV–XIII a.C., datas debatidas)', genre: 'Pentateuco / Narrativa e Lei', authorshipNote: 'Tradicionalmente associado a Moisés; estudiosos debatem datação do êxodo e redação final.', themes: ['Libertação', 'Páscoa', 'Aliança no Sinai', 'Tabernáculo'], summary: 'Narra a libertação de Israel da escravidão no Egito, a entrega da Lei e a habitação de Deus entre o povo.' },
  { id: 'lev', name: 'Levítico', testament: 'AT', canonicalOrder: 3, chronologicalPeriod: 'Deserto do Sinai', genre: 'Pentateuco / Lei e Culto', authorshipNote: 'Tradição mosaica; pesquisa crítica associa boa parte à tradição sacerdotal.', themes: ['Santidade', 'Sacrifícios', 'Expiação', 'Ética comunitária'], summary: 'Instruções sacerdotais e éticas sobre como um povo santo vive diante de Deus.' },
  { id: 'num', name: 'Números', testament: 'AT', canonicalOrder: 4, chronologicalPeriod: 'Peregrinação no Deserto', genre: 'Pentateuco / Narrativa', authorshipNote: 'Associado ao ciclo mosaico no Pentateuco.', themes: ['Fidelidade', 'Deserto', 'Murmuração', 'Promessa'], summary: 'Acompanham-se os 40 anos de travessia de Israel do Sinai até as planícies de Moabe.' },
  { id: 'deu', name: 'Deuteronômio', testament: 'AT', canonicalOrder: 5, chronologicalPeriod: 'Planícies de Moabe (pré-entrada em Canaã)', genre: 'Pentateuco / Discursos de Aliança', authorshipNote: 'Estruturado como discursos finais de Moisés; estudiosos discutem sua relação com a reforma de Josias (2Rs 22).', themes: ['Shemá', 'Amor a Deus', 'Memória', 'Justiça social'], summary: 'Renovação da aliança e chamada a amar a Deus de todo o coração antes da entrada na terra.' },
  // Históricos
  { id: 'jos', name: 'Josué', testament: 'AT', canonicalOrder: 6, chronologicalPeriod: 'Entrada em Canaã', genre: 'Histórico', authorshipNote: 'Autor anônimo; faz parte da chamada História Deuteronomista na pesquisa acadêmica.', themes: ['Terra prometida', 'Fidelidade', 'Aliança'], summary: 'Entrada e distribuição das tribos em Canaã sob liderança de Josué.' },
  { id: 'jzg', name: 'Juízes', testament: 'AT', canonicalOrder: 7, chronologicalPeriod: 'Período Pré-Monárquico', genre: 'Histórico', authorshipNote: 'Compilação anônima de narrativas tribais.', themes: ['Ciclo de infidelidade', 'Crise moral', 'Liderança carismática'], summary: 'Retrata o período turbulento entre Josué e a monarquia em Israel.' },
  { id: 'rut', name: 'Rute', testament: 'AT', canonicalOrder: 8, chronologicalPeriod: 'Tempo dos Juízes', genre: 'Narrativa / Megillot', authorshipNote: 'Autor anônimo; escrita refinada situada no período dos juízes.', themes: ['Hesed (lealdade amorosa)', 'Resgate', 'Inclusão estrangeira'], summary: 'História de lealdade entre Noemi e Rute, a moabita incluída na linhagem de Davi.' },
  { id: '1sm', name: '1 Samuel', testament: 'AT', canonicalOrder: 9, chronologicalPeriod: 'Início da Monarquia (c. séc. XI a.C.)', genre: 'Histórico', authorshipNote: 'Originalmente um único rolo com 2 Samuel; autoria anônima.', themes: ['Profecia', 'Monarquia', 'Saul e Davi'], summary: 'Transição dos juízes para a monarquia com Samuel, Saul e a ascensão de Davi.' },
  { id: '2sm', name: '2 Samuel', testament: 'AT', canonicalOrder: 10, chronologicalPeriod: 'Reinado de Davi (c. 1010–970 a.C.)', genre: 'Histórico', authorshipNote: 'Continuação direta de 1 Samuel.', themes: ['Aliança Davídica', 'Reino', 'Arrependimento'], summary: 'Reinado de Davi em Jerusalém, a promessa de 2Sm 7 e as crises de sua casa.' },
  { id: '1rs', name: '1 Reis', testament: 'AT', canonicalOrder: 11, chronologicalPeriod: 'Salomão e Reino Dividido (séc. X–IX a.C.)', genre: 'Histórico', authorshipNote: 'Originalmente unido a 2 Reis; redação final provável durante o exílio babilônico.', themes: ['Templo', 'Sabedoria', 'Divisão do reino', 'Profeta Elias'], summary: 'Glória e queda de Salomão, divisão em Israel (Norte) e Judá (Sul) e ministério de Elias.' },
  { id: '2rs', name: '2 Reis', testament: 'AT', canonicalOrder: 12, chronologicalPeriod: 'Reino Dividido até Exílio (séc. IX–VI a.C.)', genre: 'Histórico', authorshipNote: 'Continuação de 1 Reis.', themes: ['Eliseu', 'Queda de Samaria (722 a.C.)', 'Queda de Jerusalém (586 a.C.)'], summary: 'Acompanham-se os reis do Norte e do Sul até os exílios assírio e babilônico.' },
  { id: '1cr', name: '1 Crônicas', testament: 'AT', canonicalOrder: 13, chronologicalPeriod: 'Escrito no Pós-Exílio (revisitando Davi)', genre: 'Histórico / Teológico', authorshipNote: 'Autor conhecido como "o Cronista" (tradição judaica associa a Esdras; autoria exata debatida).', themes: ['Adoração', 'Genealogia', 'Continuidade da promessa'], summary: 'Releitura teológica da história de Israel focada no culto e na casa de Davi.' },
  { id: '2cr', name: '2 Crônicas', testament: 'AT', canonicalOrder: 14, chronologicalPeriod: 'Escrito no Pós-Exílio (Salomão ao decreto de Ciro)', genre: 'Histórico / Teológico', authorshipNote: 'Continuação de 1 Crônicas.', themes: ['Templo', 'Reformas espirituais', 'Esperança de retorno'], summary: 'Do templo de Salomão ao decreto persa de Ciro permitindo o retorno a Jerusalém (538 a.C.).' },
  { id: 'esd', name: 'Esdras', testament: 'AT', canonicalOrder: 15, chronologicalPeriod: 'Pós-Exílio Persa (séc. VI–V a.C.)', genre: 'Histórico', authorshipNote: 'Originalmente unido a Neemias na Bíblia Hebraica; contém memórias em 1ª pessoa.', themes: ['Reconstrução do Templo', 'Ensino da Lei'], summary: 'Retorno dos exilados sob liderança de Zorobabel e reforma espiritual conduzida por Esdras.' },
  { id: 'nee', name: 'Neemias', testament: 'AT', canonicalOrder: 16, chronologicalPeriod: 'Pós-Exílio Persa (c. 445 a.C.)', genre: 'Histórico / Memórias', authorshipNote: 'Baseado nas memórias de Neemias, governador sob o império persa.', themes: ['Reconstrução dos muros', 'Oração', 'Justiça comunitária'], summary: 'Reconstrução de Jerusalém e renovação comunitária da aliança.' },
  { id: 'est', name: 'Ester', testament: 'AT', canonicalOrder: 17, chronologicalPeriod: 'Império Persa (séc. V a.C.)', genre: 'Narrativa / Megillot', authorshipNote: 'Autor anônimo; curiosamente não menciona explicitamente o nome de Deus no texto hebraico.', themes: ['Providência oculta', 'Coragem', 'Festa de Purim'], summary: 'Livramento do povo judeu na diáspora persa através da coragem de Ester e Mardoqueu.' },
  // Poéticos e Sapienciais
  { id: 'job', name: 'Jó', testament: 'AT', canonicalOrder: 18, chronologicalPeriod: 'Cenário patriarcal; data de escrita debatida', genre: 'Sabedoria / Poesia', authorshipNote: 'Autor anônimo; obra-prima poética sobre sofrimento e soberania divina.', themes: ['Sofrimento do justo', 'Limites da retribuição simples', 'Temor a Deus'], summary: 'Diálogo profundo que confronta explicações fáceis sobre dor e justiça.' },
  { id: 'sal', name: 'Salmos', testament: 'AT', canonicalOrder: 19, chronologicalPeriod: 'De Moisés ao Pós-Exílio (coleção de séculos)', genre: 'Poesia / Hinário Litúrgico', authorshipNote: 'Coletânea de vários autores (Davi, Asafe, filhos de Corá, Salomão, Moisés e anônimos) organizada em 5 livros.', themes: ['Lamento', 'Louvor', 'Confiança', 'Realeza messiânica'], summary: 'O livro de orações de Israel, abraçando toda a gama das emoções humanas diante de Deus.' },
  { id: 'pro', name: 'Provérbios', testament: 'AT', canonicalOrder: 20, chronologicalPeriod: 'Da corte de Salomão a Ezequias', genre: 'Sabedoria', authorshipNote: 'Atribuído majoritariamente a Salomão, incluindo também sábios como Agur e o rei Lemuel.', themes: ['Sabedoria prática', 'Temor do Senhor', 'Caráter e palavras'], summary: 'Princípios sábios (não fórmulas mecânicas) para viver com discernimento cotidiano.' },
  { id: 'ecl', name: 'Eclesiastes', testament: 'AT', canonicalOrder: 21, chronologicalPeriod: 'Cenário salomônico; datação debatida entre estudiosos', genre: 'Sabedoria Crítica', authorshipNote: 'Apresenta-se como palavras de Qohélet ("o Mestre/Pregador"); há debate entre autoria salomônica e autoria posterior em sua voz literária.', themes: ['Hével (efemeridade)', 'Sentido do trabalho', 'Alegria nos dons simples'], summary: 'Meditação honesta sobre a fugacidade da vida "debaixo do sol" e o temor a Deus.' },
  { id: 'cnt', name: 'Cânticos (Cantares)', testament: 'AT', canonicalOrder: 22, chronologicalPeriod: 'Tradição salomônica', genre: 'Poesia Lírica / Amor', authorshipNote: 'Associado a Salomão no título; celebração poética do amor humano que também recebeu leituras alegóricas na história da interpretação.', themes: ['Amor conjugal', 'Beleza da criação', 'Desejo e fidelidade'], summary: 'Poemas líricos celebrando a beleza e a reciprocidade do amor.' },
  // Profetas Maiores
  { id: 'isa', name: 'Isaías', testament: 'AT', canonicalOrder: 23, chronologicalPeriod: 'Séc. VIII a.C. (com horizonte exílico e pós-exílico)', genre: 'Profético', authorshipNote: 'Tradição atribui o livro inteiro a Isaías de Jerusalém (séc. VIII a.C.); grande parte da academia moderna propõe composição em 2 ou 3 etapas (Proto, Dêutero e Trito-Isaías).', themes: ['Santidade de Deus', 'Justiça', 'Servo Sofredor', 'Nova Criação'], summary: 'Juízo sobre a infidelidade e grandiosa promessa de consolo, redenção e restauração.' },
  { id: 'jer', name: 'Jeremias', testament: 'AT', canonicalOrder: 24, chronologicalPeriod: 'Últimos anos de Judá até 586 a.C.', genre: 'Profético', authorshipNote: 'Profecias de Jeremias registradas com ajuda de seu escriba Baruque.', themes: ['Lamento profético', 'Nova Aliança (Jr 31)', 'Fidelidade em crise'], summary: 'Chamado doloroso à conversão às vésperas da queda de Jerusalém e promessa de uma Nova Aliança.' },
  { id: 'lam', name: 'Lamentações', testament: 'AT', canonicalOrder: 25, chronologicalPeriod: 'Logo após 586 a.C.', genre: 'Poesia / Lamento', authorshipNote: 'Tradicionalmente atribuído a Jeremias; o texto em si é anônimo e estruturado em poemas acrósticos.', themes: ['Luto coletivo', 'Dor honesta', 'Misericórdia renovada'], summary: 'Cinco elegias chorando a destruição de Jerusalém sem silenciar a esperança.' },
  { id: 'eze', name: 'Ezequiel', testament: 'AT', canonicalOrder: 26, chronologicalPeriod: 'Exílio na Babilônia (593–571 a.C.)', genre: 'Profético / Visões', authorshipNote: 'Sacerdote e profeta exilado na Babilônia.', themes: ['Glória de Deus', 'Coração novo', 'Vale de ossos secos'], summary: 'Visões simbólicas sobre responsabilidade moral, restauração pelo Espírito e presença divina no exílio.' },
  { id: 'dan', name: 'Daniel', testament: 'AT', canonicalOrder: 27, chronologicalPeriod: 'Cenário exílico (séc. VI a.C.); datação acadêmica debatida', genre: 'Narrativa & Apocalíptico', authorshipNote: 'Tradição situa a composição no séc. VI a.C.; muitos estudiosos críticos datam sua forma final no séc. II a.C. (período macabeu).', themes: ['Soberania sobre impérios', 'Fidelidade cultural', 'Filho do Homem'], summary: 'Narrativas de fidelidade na diáspora e visões apocalípticas sobre o Reino eterno de Deus.' },
  // Profetas Menores (Os Doze)
  { id: 'ose', name: 'Oseias', testament: 'AT', canonicalOrder: 28, chronologicalPeriod: 'Reino do Norte (séc. VIII a.C.)', genre: 'Profético', authorshipNote: 'Profeta Oseias, contemporâneo de Amós e Isaías.', themes: ['Amor fiel de Deus', 'Infidelidade espiritual'], summary: 'Usa a metáfora do casamento para revelar a dor e a persistência do amor divino.' },
  { id: 'joe', name: 'Joel', testament: 'AT', canonicalOrder: 29, chronologicalPeriod: 'Judá (datação debatida)', genre: 'Profético', authorshipNote: 'Joel, filho de Petuel.', themes: ['Dia do Senhor', 'Arrependimento', 'Derramamento do Espírito'], summary: 'De uma praga de gafanhotos à promessa do Espírito citado em Atos 2.' },
  { id: 'amo', name: 'Amós', testament: 'AT', canonicalOrder: 30, chronologicalPeriod: 'Reino do Norte (c. 760 a.C.)', genre: 'Profético', authorshipNote: 'Pastor de Tecoa enviado a Israel do Norte.', themes: ['Justiça social', 'Crítica à religião hipócrita'], summary: 'Denúncia contundente contra a opressão dos pobres sob aparência de religiosidade próspera.' },
  { id: 'oba', name: 'Obadias', testament: 'AT', canonicalOrder: 31, chronologicalPeriod: 'Provavelmente após 586 a.C.', genre: 'Profético', authorshipNote: 'Menor livro do Antigo Testamento (21 versículos).', themes: ['Soberba das nações', 'Justiça'], summary: 'Oráculo sobre Edom e a soberania do Reino de Deus.' },
  { id: 'jon', name: 'Jonas', testament: 'AT', canonicalOrder: 32, chronologicalPeriod: 'Cenário do séc. VIII a.C. (Assíria)', genre: 'Narrativa Profética / Sátira Teológica', authorshipNote: 'Autor anônimo; estudiosos debatem gênero (narrativa histórica vs. parábola profética).', themes: ['Misericórdia universal', 'Preconceito religioso'], summary: 'Confronta o estreitamento nacionalista ao mostrar a compaixão de Deus até por Nínive.' },
  { id: 'miq', name: 'Miqueias', testament: 'AT', canonicalOrder: 33, chronologicalPeriod: 'Judá (séc. VIII a.C.)', genre: 'Profético', authorshipNote: 'Contemporâneo rural de Isaías.', themes: ['Praticar justiça, amar misericórdia, andar humildemente', 'Belém'], summary: 'Alterna denúncia social contra líderes corruptos e esperança messiânica.' },
  { id: 'nau', name: 'Naum', testament: 'AT', canonicalOrder: 34, chronologicalPeriod: 'Antes de 612 a.C.', genre: 'Profético', authorshipNote: 'Naum de Elcos.', themes: ['Queda de Nínive', 'Limite dos impérios violentos'], summary: 'Anuncia o fim do império assírio opressor.' },
  { id: 'hab', name: 'Habacuque', testament: 'AT', canonicalOrder: 35, chronologicalPeriod: 'Vésperas da invasão babilônica (c. 605 a.C.)', genre: 'Profético / Diálogo', authorshipNote: 'Profeta Habacuque.', themes: ['Questionamento honesto', 'O justo viverá pela fé'], summary: 'Diálogo sincero com Deus diante da injustiça e cântico de confiança mesmo sem colheita.' },
  { id: 'sof', name: 'Sofonias', testament: 'AT', canonicalOrder: 36, chronologicalPeriod: 'Reinado de Josias (séc. VII a.C.)', genre: 'Profético', authorshipNote: 'Sofonias, em Judá.', themes: ['Dia do Senhor', 'Remanescente humilde'], summary: 'Chamado à humildade e promessa de Deus se alegrando com cânticos sobre seu povo.' },
  { id: 'age', name: 'Ageu', testament: 'AT', canonicalOrder: 37, chronologicalPeriod: 'Pós-Exílio (520 a.C.)', genre: 'Profético', authorshipNote: 'Datado com precisão no segundo ano de Dario I.', themes: ['Prioridades', 'Reconstrução do Templo'], summary: 'Encoraja a comunidade pós-exílica a retomar a reconstrução do templo.' },
  { id: 'zac', name: 'Zacarias', testament: 'AT', canonicalOrder: 38, chronologicalPeriod: 'Pós-Exílio (a partir de 520 a.C.)', genre: 'Profético / Visões', authorshipNote: 'Contemporâneo de Ageu; estudiosos debatem unidade redacional entre caps. 1–8 e 9–14.', themes: ['Esperança messiânica', 'Rei humilde', 'Renovação'], summary: 'Visões de encorajamento e promessas messiânicas muito citadas na paixão de Jesus.' },
  { id: 'mal', name: 'Malaquias', testament: 'AT', canonicalOrder: 39, chronologicalPeriod: 'Pós-Exílio (séc. V a.C.)', genre: 'Profético / Disputas', authorshipNote: 'Significa "meu mensageiro"; último livro do cânon protestante do AT.', themes: ['Fidelidade', 'Adoração sincera', 'Mensageiro preparador'], summary: 'Confronta o cinismo espiritual pós-exílico e aponta para a vinda do mensageiro.' },
  // Novo Testamento — Evangelhos e Atos
  { id: 'mat', name: 'Mateus', testament: 'NT', canonicalOrder: 40, chronologicalPeriod: 'Escrito no séc. I d.C. (c. 60–85 d.C.)', genre: 'Evangelho Sinótico', authorshipNote: 'Tradicionalmente atribuído ao apóstolo Mateus; a academia discute uso de Marcos e da fonte Q.', themes: ['Reino dos Céus', 'Sermão do Monte', 'Cumprimento das Escrituras'], summary: 'Apresenta Jesus como o Messias prometido a Israel e mestre da nova justiça do Reino.' },
  { id: 'mar', name: 'Marcos', testament: 'NT', canonicalOrder: 41, chronologicalPeriod: 'Séc. I d.C. (provavelmente o 1º Evangelho, c. 65–70 d.C.)', genre: 'Evangelho Sinótico', authorshipNote: 'Associado pela tradição patrística a João Marcos e à pregação de Pedro em Roma.', themes: ['Ação imediata', 'Discipulado na cruz', 'Identidade de Jesus'], summary: 'Narrativa ágil e dramática centrada no caminho de Jesus rumo à cruz.' },
  { id: 'luc', name: 'Lucas', testament: 'NT', canonicalOrder: 42, chronologicalPeriod: 'Séc. I d.C. (c. 60–85 d.C.)', genre: 'Evangelho Sinótico / História', authorshipNote: 'Tradicionalmente atribuído a Lucas, médico e companheiro de Paulo; forma obra em 2 volumes com Atos.', themes: ['Compaixão pelos marginalizados', 'Parábolas', 'Espírito Santo', 'Universalidade'], summary: 'Relato cuidadoso enfatizando a graça de Jesus a pobres, mulheres, samaritanos e gentios.' },
  { id: 'joa', name: 'João', testament: 'NT', canonicalOrder: 43, chronologicalPeriod: 'Séc. I d.C. (c. 85–95 d.C.)', genre: 'Evangelho', authorshipNote: 'Associado ao "discípulo amado" / tradição joanina (apóstolo João e/ou comunidade joanina).', themes: ['Verbo encarnado (Logos)', 'Sinais', 'Eu Sou', 'Vida eterna'], summary: 'Evangelho profundamente teológico organizado em torno de sete sinais e discursos de Jesus.' },
  { id: 'ato', name: 'Atos dos Apóstolos', testament: 'NT', canonicalOrder: 44, chronologicalPeriod: 'Igreja Primitiva (c. 30–62 d.C.)', genre: 'História da Igreja Primitiva', authorshipNote: 'Segundo volume do autor de Lucas.', themes: ['Pentecostes', 'Missão de Jerusalém a Roma', 'Inclusão dos gentios'], summary: 'Expansão do movimento cristão primitivo guiado pelo Espírito Santo pelo Império Romano.' },
  // Cartas Paulinas
  { id: 'rom', name: 'Romanos', testament: 'NT', canonicalOrder: 45, chronologicalPeriod: 'Escrita c. 57 d.C. em Corinto', genre: 'Epístola Paulina', authorshipNote: 'Autoria indiscutida do apóstolo Paulo (com Tércio como escriba).', themes: ['Justificação pela fé', 'Graça', 'Vida no Espírito', 'Unidade entre judeus e gentios'], summary: 'A exposição teológica mais sistemática de Paulo sobre o evangelho.' },
  { id: '1co', name: '1 Coríntios', testament: 'NT', canonicalOrder: 46, chronologicalPeriod: 'c. 54–55 d.C.', genre: 'Epístola Paulina', authorshipNote: 'Autoria indiscutida de Paulo.', themes: ['Unidade', 'Sabedoria da cruz', 'Amor (1Co 13)', 'Ressurreição (1Co 15)'], summary: 'Paulo responde a divisões e dilemas éticos reais da igreja urbana em Corinto.' },
  { id: '2co', name: '2 Coríntios', testament: 'NT', canonicalOrder: 47, chronologicalPeriod: 'c. 55–56 d.C.', genre: 'Epístola Paulina', authorshipNote: 'Autoria indiscutida de Paulo.', themes: ['Poder na fraqueza', 'Reconciliação', 'Generosidade'], summary: 'Carta mais pessoal de Paulo, defendendo um ministério moldado pela vulnerabilidade da cruz.' },
  { id: 'gal', name: 'Gálatas', testament: 'NT', canonicalOrder: 48, chronologicalPeriod: 'c. 48–55 d.C.', genre: 'Epístola Paulina', authorshipNote: 'Autoria indiscutida de Paulo.', themes: ['Liberdade cristã', 'Graça vs. legalismo', 'Fruto do Espírito'], summary: 'Defesa apaixonada de que a aceitação diante de Deus vem pela fé em Cristo, não por obras da lei.' },
  { id: 'efe', name: 'Efésios', testament: 'NT', canonicalOrder: 49, chronologicalPeriod: 'Séc. I d.C.', genre: 'Epístola', authorshipNote: 'Tradicionalmente atribuída a Paulo na prisão; estudiosos críticos debatem autoria direta vs. escola paulina.', themes: ['Unidade cósmica em Cristo', 'Igreja como corpo', 'Nova humanidade'], summary: 'Contempla o plano de Deus de reconciliar todas as coisas em Cristo e suas implicações comunitárias.' },
  { id: 'flp', name: 'Filipenses', testament: 'NT', canonicalOrder: 50, chronologicalPeriod: 'c. 60–62 d.C.', genre: 'Epístola Paulina', authorshipNote: 'Autoria indiscutida de Paulo, escrita da prisão.', themes: ['Alegria na adversidade', 'Humildade de Cristo (Fl 2)', 'Contentamento'], summary: 'Carta afetuosa de gratidão e encorajamento centrada na mente humilde de Cristo.' },
  { id: 'col', name: 'Colossenses', testament: 'NT', canonicalOrder: 51, chronologicalPeriod: 'Séc. I d.C.', genre: 'Epístola', authorshipNote: 'Tradicionalmente paulina; há debate acadêmico sobre autoria direta ou discípulo próximo.', themes: ['Supremacia de Cristo', 'Plenitude', 'Vida renovada'], summary: 'Afirma a suficiência absoluta de Cristo sobre poderes espirituais e filosofias humanas.' },
  { id: '1ts', name: '1 Tessalonicenses', testament: 'NT', canonicalOrder: 52, chronologicalPeriod: 'c. 50–51 d.C. (um dos escritos mais antigos do NT)', genre: 'Epístola Paulina', authorshipNote: 'Autoria indiscutida de Paulo.', themes: ['Esperança', 'Fidelidade cotidiana', 'Volta de Cristo'], summary: 'Encorajamento pastoral a uma igreja jovem enfrentando pressão social.' },
  { id: '2ts', name: '2 Tessalonicenses', testament: 'NT', canonicalOrder: 53, chronologicalPeriod: 'Séc. I d.C.', genre: 'Epístola', authorshipNote: 'Tradição paulina; parte da academia debate autoria.', themes: ['Perseverança', 'Trabalho digno', 'Sobriedade escatológica'], summary: 'Corrige alarmismos sobre o fim dos tempos e chama ao trabalho sereno.' },
  { id: '1tm', name: '1 Timóteo', testament: 'NT', canonicalOrder: 54, chronologicalPeriod: 'Séc. I d.C.', genre: 'Epístola Pastoral', authorshipNote: 'Atribuída a Paulo; a maioria da pesquisa histórico-crítica debate datação tardia nas Epístolas Pastorais.', themes: ['Cuidado comunitário', 'Caráter de líderes', 'Sã doutrina'], summary: 'Orientações pastorais para a organização saudável da igreja em Éfeso.' },
  { id: '2tm', name: '2 Timóteo', testament: 'NT', canonicalOrder: 55, chronologicalPeriod: 'Séc. I d.C.', genre: 'Epístola Pastoral', authorshipNote: 'Lida pela tradição como testamento final de Paulo; discutida dentro do bloco das Pastorais.', themes: ['Coragem', 'Escrituras', 'Legado fiel'], summary: 'Apelo pessoal à firmeza no evangelho em tempos difíceis.' },
  { id: 'tit', name: 'Tito', testament: 'NT', canonicalOrder: 56, chronologicalPeriod: 'Séc. I d.C.', genre: 'Epístola Pastoral', authorshipNote: 'Bloco das Epístolas Pastorais (mesmo debate de autoria).', themes: ['Graça educativa', 'Boas obras', 'Integridade'], summary: 'Orientações para a igreja na ilha de Creta unir fé e ética.' },
  { id: 'flm', name: 'Filemom', testament: 'NT', canonicalOrder: 57, chronologicalPeriod: 'c. 60 d.C.', genre: 'Epístola Paulina', authorshipNote: 'Autoria indiscutida de Paulo; carta mais curta de Paulo.', themes: ['Reconciliação', 'Dignidade humana', 'Irmandade em Cristo'], summary: 'Intercede pelo escravo fugitivo Onésimo para ser recebido "não mais como escravo, mas como irmão amado".' },
  // Epístolas Gerais e Apocalipse
  { id: 'heb', name: 'Hebreus', testament: 'NT', canonicalOrder: 58, chronologicalPeriod: 'Séc. I d.C. (provavelmente antes de 70 d.C.)', genre: 'Sermão / Epístola', authorshipNote: 'Anonimato explícito desde a Antiguidade (Orígenes já dizia: "só Deus sabe quem escreveu").', themes: ['Sacerdócio de Cristo', 'Nova Aliança', 'Fé perseverante (Hb 11)'], summary: 'Homilia erudita mostrando como Cristo cumpre e supera o sacerdócio e os sacrifícios antigos.' },
  { id: 'tia', name: 'Tiago', testament: 'NT', canonicalOrder: 59, chronologicalPeriod: 'Séc. I d.C.', genre: 'Sabedoria Cristã / Epístola', authorshipNote: 'Tradicionalmente associado a Tiago, irmão de Jesus e líder em Jerusalém.', themes: ['Fé que se manifesta em obras', 'Controle da língua', 'Justiça aos pobres'], summary: 'Literatura sapiencial prática que lembra que fé viva transforma escolhas reais.' },
  { id: '1pe', name: '1 Pedro', testament: 'NT', canonicalOrder: 60, chronologicalPeriod: 'Séc. I d.C.', genre: 'Epístola Geral', authorshipNote: 'Tradicionalmente de Pedro (via Silvano); há debate acadêmico sobre a datação e redação grega.', themes: ['Esperança viva', 'Estrangeiros e peregrinos', 'Dignidade no sofrimento'], summary: 'Fortalece cristãos marginalizados na Ásia Menor a viverem com esperança e bondade.' },
  { id: '2pe', name: '2 Pedro', testament: 'NT', canonicalOrder: 61, chronologicalPeriod: 'Final do séc. I / início do II d.C.', genre: 'Epístola Geral', authorshipNote: 'Sua autoria petrina direta é amplamente debatida por estudiosos desde a Antiguidade.', themes: ['Crescimento na graça', 'Discernimento', 'Paciência de Deus'], summary: 'Alerta contra falsos mestres e reafirma a esperança da renovação do mundo.' },
  { id: '1jo', name: '1 João', testament: 'NT', canonicalOrder: 62, chronologicalPeriod: 'Final do séc. I d.C.', genre: 'Epístola Joanina', authorshipNote: 'Vinculada ao mesmo círculo do Evangelho de João.', themes: ['Deus é amor', 'Luz e verdade', 'Amor ao próximo concreto'], summary: 'Combina profundidade teológica e amor prático: ninguém ama a Deus sem amar o irmão.' },
  { id: '2jo', name: '2 João', testament: 'NT', canonicalOrder: 63, chronologicalPeriod: 'Final do séc. I d.C.', genre: 'Epístola Joanina', authorshipNote: 'Escrita pelo "Presbítero" (círculo joanino).', themes: ['Verdade e amor', 'Hospitalidade com discernimento'], summary: 'Breve bilhete pastoral sobre caminhar na verdade e no amor.' },
  { id: '3jo', name: '3 João', testament: 'NT', canonicalOrder: 64, chronologicalPeriod: 'Final do séc. I d.C.', genre: 'Epístola Joanina', authorshipNote: 'Círculo joanino.', themes: ['Hospitalidade', 'Liderança humilde'], summary: 'Elogia a generosidade de Gaio e reprova o autoritarismo de Diótrefes.' },
  { id: 'jud', name: 'Judas', testament: 'NT', canonicalOrder: 65, chronologicalPeriod: 'Séc. I d.C.', genre: 'Epístola Geral', authorshipNote: 'Apresenta-se como Judas, irmão de Tiago.', themes: ['Fidelidade', 'Misericórdia', 'Doxologia'], summary: 'Carta breve exortando a defender a fé com firmeza e compaixão.' },
  { id: 'apo', name: 'Apocalipse', testament: 'NT', canonicalOrder: 66, chronologicalPeriod: 'Final do séc. I d.C. (provavelmente sob Domiciano, c. 95 d.C.)', genre: 'Apocalíptico / Profético / Epístola', authorshipNote: 'Escrito por João em Patmos; há debate antigo se trata-se do apóstolo João ou de outro profeta João da Ásia.', themes: ['Soberania do Cordeiro', 'Crítica à idolatria imperial', 'Nova Criação (Ap 21–22)'], summary: 'Literatura simbólica de esperança para igrejas sob pressão imperial — culminando na renovação de todas as coisas.' },
]

export const BIBLE_CHRONOLOGY_ERAS = [
  { era: '1. Origens e Patriarcas', books: 'Gênesis (e cenário de Jó)', note: 'Ordem dos livros ≠ ordem cronológica: Jó aparece nos Poéticos, mas ambienta-se na era patriarcal.' },
  { era: '2. Êxodo, Sinai e Deserto', books: 'Êxodo, Levítico, Números, Deuteronômio', note: 'Formação de Israel como povo da aliança.' },
  { era: '3. Canaã e Juízes', books: 'Josué, Juízes, Rute', note: 'Rute situa-se explicitamente "nos dias em que julgavam os juízes" (Rt 1:1).' },
  { era: '4. Monarquia Unida', books: '1 e 2 Samuel, 1 Reis 1–11, boa parte de Salmos, Provérbios, Eclesiastes e Cânticos', note: 'Reinos de Saul, Davi e Salomão.' },
  { era: '5. Reino Dividido (Israel & Judá)', books: '1 Reis 12 a 2 Reis 25 + Profetas pré-exílicos (Amós, Oseias, Isaías, Miqueias, Jeremias, Habacuque, Sofonias, Jonas, Naum)', note: 'Os livros proféticos no cânon ficam no fim do AT, mas acontecem historicamente durante 1–2 Reis!' },
  { era: '6. Exílio na Babilônia (586–538 a.C.)', books: 'Lamentações, Ezequiel, Daniel (cenário), partes de Salmos (ex.: Sl 137)', note: 'Momento decisivo de crise e amadurecimento teológico de Israel.' },
  { era: '7. Retorno Pós-Exílico (Período Persa)', books: 'Esdras, Neemias, Ester, Ageu, Zacarias, Malaquias, 1–2 Crônicas (redação)', note: 'Reconstrução do Templo e da comunidade em Jerusalém.' },
  { era: '8. Período Intertestamentário (c. 400 anos)', books: 'Contexto histórico: Império Persa → Alexandre/Helenismo → Macabeus → Império Romano', note: 'Fundamental para entender fariseus, saduceus, sinagogas e o grego koiné no Novo Testamento.' },
  { era: '9. Vida de Jesus e Igreja Primitiva (Séc. I d.C.)', books: 'Evangelhos (eventos c. 4 a.C.–30 d.C.), Atos, Epístolas Paulinas (muitas escritas ANTES dos Evangelhos!), Epístolas Gerais e Apocalipse', note: 'Curiosidade cronológica: 1 Tessalonicenses e Gálatas foram escritas antes da maioria dos Evangelhos!' },
]

export const INITIAL_BIBLE_CROSS_REFS: BibleCrossReference[] = [
  {
    id: 'xref-1',
    passage: 'Gênesis 1:1–3',
    location: 'Pentateuco · Prólogo da Criação',
    surroundingContext: 'Abre toda a narrativa bíblica estabelecendo Deus como Criador que traz ordem, luz e vida ao caos.',
    historicalContext: 'Contrasta com mitos mesopotâmicos de criação nascida de guerras entre deuses, apresentando um único Deus que cria pela palavra.',
    relatedPassages: [
      { ref: 'João 1:1–5', testament: 'NT', connection: 'João retoma intencionalmente "No princípio" (En archē) para apresentar Jesus como o Verbo criador e a luz verdadeira.' },
      { ref: 'Salmo 33:6–9', testament: 'AT', connection: 'Celebra poeticamente a criação pela palavra e sopro do Senhor.' },
      { ref: '2 Coríntios 4:6', testament: 'NT', connection: 'Paulo conecta o "haja luz" da criação à iluminação espiritual no rosto de Cristo.' },
      { ref: 'Apocalipse 21:1–5', testament: 'NT', connection: 'Fecha o arco bíblico com a promessa de "novo céu e nova terra".' },
    ],
    thematicNote: 'Criação e Nova Criação formam as duas extremidades da narrativa bíblica.',
  },
  {
    id: 'xref-2',
    passage: 'Isaías 53:3–7',
    location: 'Profetas Maiores · Quarto Cântico do Servo',
    surroundingContext: 'Parte dos chamados Cânticos do Servo em Isaías 40–55, anunciando consolo e redenção ao povo exilado.',
    historicalContext: 'Dirigido originalmente a Israel em contexto de exílio e restauração; na tradição cristã, lido como retrato profético do sofrimento redentor de Cristo.',
    relatedPassages: [
      { ref: 'Atos 8:32–35', testament: 'NT', connection: 'Filipe encontra o oficial etíope lendo exatamente Isaías 53:7–8 e parte desse texto para anunciar Jesus.' },
      { ref: '1 Pedro 2:22–25', testament: 'NT', connection: 'Pedro cita diretamente expressões de Isaías 53 ao refletir sobre a cruz de Cristo.' },
      { ref: 'Marcos 10:45', testament: 'NT', connection: 'Ecoa a linguagem do Servo que dá sua vida em resgate por muitos.' },
    ],
    thematicNote: 'No judaísmo rabínico, o Servo é frequentemente interpretado como o próprio povo de Israel; no Novo Testamento, os autores aplicam a passagem a Jesus — um exemplo importante de como conhecer interpretações distintas aprofunda o estudo.',
  },
  {
    id: 'xref-3',
    passage: 'Habacuque 2:4',
    location: 'Profetas Menores · Resposta de Deus ao lamento do profeta',
    surroundingContext: 'Habacuque questiona por que Deus permite a injustiça e usa a Babilônia; Deus responde contrastando o orgulhoso com o justo que persevera em fidelidade.',
    historicalContext: 'Vésperas da invasão babilônica sobre Judá (final do século VII a.C.).',
    relatedPassages: [
      { ref: 'Romanos 1:17', testament: 'NT', connection: 'Paulo cita Habacuque 2:4 como texto-chave de sua tese sobre a justiça de Deus revelada pela fé.' },
      { ref: 'Gálatas 3:11', testament: 'NT', connection: 'Retoma o versículo na discussão sobre fé e lei.' },
      { ref: 'Hebreus 10:38', testament: 'NT', connection: 'Aplica a frase no sentido original de perseverança fiel em tempos de provação.' },
    ],
    thematicNote: 'A palavra hebraica emunah combina "fé", "confiança" e "fidelidade constante".',
  },
  {
    id: 'xref-4',
    passage: 'Miqueias 6:8',
    location: 'Profetas Menores · Processo da Aliança',
    surroundingContext: 'Diante da pergunta sobre quais sacrifícios agradam a Deus, o profeta resume a essência ética da aliança.',
    historicalContext: 'Século VIII a.C. em Judá, marcado por desigualdade social e ritualismo sem ética.',
    relatedPassages: [
      { ref: 'Deuteronômio 10:12–13', testament: 'AT', connection: 'Ecoa o resumo clássico da Lei: temer, amar e andar nos caminhos do Senhor.' },
      { ref: 'Amós 5:21–24', testament: 'AT', connection: 'Rejeita cultos vazios desconectados de justiça e retidão.' },
      { ref: 'Mateus 23:23', testament: 'NT', connection: 'Jesus lembra aos líderes religiosos os preceitos mais importantes da Lei: justiça, misericórdia e fidelidade.' },
    ],
    thematicNote: 'Mostra a continuidade ética profunda entre os profetas do AT e o ensino de Jesus.',
  },
  {
    id: 'xref-5',
    passage: 'Salmo 22:1',
    location: 'Salmos · Lamento individual de Davi que culmina em louvor',
    surroundingContext: 'Começa com um grito angustiante de abandono, mas a segunda metade do salmo (vv. 22–31) transforma-se em confiança e anúncio às nações.',
    historicalContext: 'Poesia litúrgica israelita usada para expressar dor extrema sem romper o diálogo com Deus.',
    relatedPassages: [
      { ref: 'Mateus 27:46', testament: 'NT', connection: 'Jesus clama as palavras iniciais do Salmo 22 na cruz, assumindo a linguagem do lamento de Israel.' },
      { ref: 'Marcos 15:34', testament: 'NT', connection: 'Preserva o grito em aramaico ("Eloí, Eloí, lamá sabactâni").' },
      { ref: 'Hebreus 2:12', testament: 'NT', connection: 'Cita o versículo 22 do mesmo salmo para mostrar a solidariedade de Cristo com seus irmãos.' },
    ],
    thematicNote: 'Ler o Salmo 22 inteiro evita isolar o versículo 1 de seu desfecho de confiança.',
  },
]

export const INITIAL_BIBLE_DICTIONARY: BibleDictionaryTerm[] = [
  {
    id: 'dic-1',
    term: 'Hermenêutica',
    originalWord: 'Grego: hermēneuō (interpretar)',
    definition: 'Disciplina que estuda os princípios e métodos para interpretar textos com rigor, respeitando gênero literário, língua e contexto.',
    theologicalContext: 'Evita leituras isoladas ou arbitrárias de versículos fora de contexto.',
    keyPassages: ['Lucas 24:27', 'Neemias 8:8'],
  },
  {
    id: 'dic-2',
    term: 'Exegese × Eisegese',
    originalWord: 'Grego: ex- (para fora) vs. eis- (para dentro)',
    definition: 'Exegese é extrair o significado que o texto efetivamente comunica em seu contexto; Eisegese é projetar ideias pessoais previamente prontas para dentro do texto.',
    theologicalContext: 'Princípio central de honestidade no estudo bíblico sério.',
    keyPassages: ['2 Timóteo 2:15'],
  },
  {
    id: 'dic-3',
    term: 'Hesed (Misericórdia / Lealdade Amorosa)',
    originalWord: 'Hebraico: חֶסֶד (ḥesed)',
    definition: 'Amor fiel, solidário e comprometido com a aliança — mais profundo que um sentimento passageiro.',
    theologicalContext: 'Um dos atributos mais celebrados de Deus no Antigo Testamento.',
    keyPassages: ['Êxodo 34:6', 'Rute 1–4', 'Salmo 136'],
  },
  {
    id: 'dic-4',
    term: 'Shalom',
    originalWord: 'Hebraico: שָׁלוֹם (šālôm)',
    definition: 'Integridade, plenitude, bem-estar comunitário e harmonia nas relações — muito além da simples ausência de guerra.',
    theologicalContext: 'Descreve a visão bíblica de restauração da criação e das relações humanas.',
    keyPassages: ['Números 6:24–26', 'Jeremias 29:7', 'Isaías 32:17'],
  },
  {
    id: 'dic-5',
    term: 'Metanoia (Arrependimento)',
    originalWord: 'Grego: μετάνοια (metánoia)',
    definition: 'Transformação profunda de mente, percepção e direção de vida — não apenas remorso momentâneo.',
    theologicalContext: 'Palavra central na pregação de João Batista e de Jesus sobre o Reino de Deus.',
    keyPassages: ['Marcos 1:15', 'Romanos 12:2'],
  },
  {
    id: 'dic-6',
    term: 'Aliança (Pacto)',
    originalWord: 'Hebraico: בְּרִית (berît) / Grego: diathēkē',
    definition: 'Compromisso relacional solene que estrutura a história bíblica (Noé, Abraão, Sinai, Davi e Nova Aliança em Cristo).',
    theologicalContext: 'Fio condutor que conecta Antigo e Novo Testamento.',
    keyPassages: ['Gênesis 15', 'Jeremias 31:31–34', 'Lucas 22:20'],
  },
]

export const BIBLE_ATLAS_REGIONS: BibleAtlasRegion[] = [
  {
    id: 'atl-crescente',
    name: 'Crescente Fértil (Mesopotâmia)',
    period: 'Origens, Patriarcas e Exílio',
    geography: 'Arco fértil entre os rios Tigre e Eufrates (atual Iraque, Síria e sul da Turquia).',
    culturalContext: 'Berço de Ur dos Caldeus (origem de Abraão), da Assíria (Nínive) e da Babilônia (exílio de Judá).',
    keyEvents: ['Chamado de Abraão em Ur/Harã', 'Exílio babilônico (586 a.C.)', 'Ministério de Ezequiel e Daniel'],
  },
  {
    id: 'atl-canaa',
    name: 'Canaã, Judeia e Jerusalém',
    period: 'Do Período Patriarcal ao Século I d.C.',
    geography: 'Faixa montanhosa e litorânea estratégica entre o Mediterrâneo, o vale do Jordão e o deserto — ponte comercial entre Egito e Mesopotâmia.',
    culturalContext: 'Posição geopolítica explica por que Israel e Judá frequentemente ficavam no caminho de grandes impérios.',
    keyEvents: ['Estabelecimento de Jerusalém sob Davi', 'Templo de Salomão e Segundo Templo', 'Paixão e Ressurreição de Jesus'],
  },
  {
    id: 'atl-galileia',
    name: 'Galileia',
    period: 'Século I d.C.',
    geography: 'Região norte de Israel, marcada por colinas férteis e pelo Mar da Galileia (lago de água doce).',
    culturalContext: 'Região rural e pesqueira, culturalmente plural e distante do centro sacerdotal de Jerusalém.',
    keyEvents: ['Infância de Jesus em Nazaré', 'Chamado dos discípulos em Cafarnaum', 'Grande parte das parábolas e ensinos'],
  },
  {
    id: 'atl-roma',
    name: 'Mundo Greco-Romano (Ásia Menor, Grécia e Roma)',
    period: 'Século I d.C.',
    geography: 'Cidades portuárias e estradas romanas ao redor do Mediterrâneo (Antioquia, Éfeso, Filipos, Corinto, Atenas, Roma).',
    culturalContext: 'Ambiente urbano helenístico, culto imperial romano, sinagogas da diáspora e escolas filosóficas.',
    keyEvents: ['Viagens missionárias em Atos', 'Escrita das cartas paulinas', 'Igrejas da Ásia no Apocalipse'],
  },
]

export const INITIAL_THEOLOGICAL_REFERENCES: BibleTheologicalReference[] = [
  {
    id: 'theo-candeeiro',
    title: 'Coletivo Candeeiro',
    authorOrSource: 'Coletivo Candeeiro',
    kind: 'Coletivo / Canal',
    traditionContext: 'Cristianismo protestante/evangélico brasileiro com ênfase em teologia bíblica, cultura, arte e leitura contextualizada das Escrituras.',
    description:
      'Produções, podcasts e textos que promovem fé pensada, diálogo honesto com cultura e estudo bíblico sem superficialidade.',
    url: 'https://www.youtube.com/@ColetivoCandeeiro',
  },
  {
    id: 'theo-marco',
    title: 'Marco Telles',
    authorOrSource: 'Marco Telles',
    kind: 'Coletivo / Canal',
    traditionContext: 'Teólogo, músico e comunicador brasileiro ligado à reflexão bíblica acessível, teologia pública e espiritualidade madura.',
    description:
      'Ensinos, vídeos e reflexões focados em leitura atenta do texto bíblico, história cristã e vida cotidiana com profundidade.',
  },
  {
    id: 'theo-fee',
    title: 'Entendes o que Lês? (How to Read the Bible for All Its Worth)',
    authorOrSource: 'Gordon D. Fee & Douglas Stuart',
    kind: 'Hermenêutica',
    traditionContext: 'Erudição evangélica clássica (pentecostal/reformada), amplamente usada em seminários de diversas denominações.',
    description:
      'Guia didático indispensável sobre como ler cada gênero literário da Bíblia (narrativa, salmos, profecia, evangelhos, epístolas, apocalíptico).',
  },
  {
    id: 'theo-gonzalez',
    title: 'Uma História Ilustrada do Cristianismo',
    authorOrSource: 'Justo L. González',
    kind: 'História da Igreja',
    traditionContext: 'Historiador cubano-americano (tradição metodista), reconhecido internacionalmente pelo rigor e clareza ecumênica.',
    description:
      'Narrativa acessível e rigorosa sobre a história da Igreja dos apóstolos até o século XXI.',
  },
  {
    id: 'theo-wright',
    title: 'Simplesmente Cristão / Série "Para Todos" (NT)',
    authorOrSource: 'N. T. Wright',
    kind: 'Comentário',
    traditionContext: 'Tradição anglicana; um dos maiores especialistas contemporâneos em Novo Testamento e judaísmo do Segundo Templo.',
    description:
      'Conecta rigor histórico do século I com teologia da Nova Criação e comentários acessíveis de cada livro do Novo Testamento.',
  },
  {
    id: 'theo-stott',
    title: 'A Cruz de Cristo / A Mensagem de Romanos',
    authorOrSource: 'John Stott',
    kind: 'Comentário',
    traditionContext: 'Tradição anglicana evangélica, marcada por clareza expositiva e compromisso ético-social.',
    description:
      'Referência equilibrada para estudo expositivo e diálogo entre Escrituras e mundo contemporâneo.',
  },
  {
    id: 'theo-lewis',
    title: 'Cristianismo Puro e Simples / Reflexões sobre os Salmos',
    authorOrSource: 'C. S. Lewis',
    kind: 'Livro',
    traditionContext: 'Tradição anglicana; professor de literatura medieval e renascentista em Oxford e Cambridge.',
    description:
      'Une sensibilidade literária, clareza filosófica e honestidade intelectual na abordagem da fé cristã.',
  },
]

export const INITIAL_BIBLE_STATE: BibleState = {
  studies: [
    {
      id: 'bstudy-exemplo-1',
      createdAt: '2026-12-01',
      updatedAt: '2026-12-01T08:25:00.000Z',
      title: 'Justiça, Misericórdia e Humildade na Aliança',
      passage: 'Miqueias 6:6–8',
      bookName: 'Miqueias',
      topicTag: 'Ética Profética',
      biblicalText:
        'Ele mostrou a você, ó homem, o que é bom e o que o Senhor exige: pratique a justiça, ame a fidelidade e ande humildemente com o seu Deus. (Anote aqui a tradução de sua preferência.)',
      translationUsed: 'NVI / Notas pessoais',
      historicalContext:
        'Século VIII a.C. em Judá. O profeta confronta a tentativa de compensar injustiças sociais com ofertas religiosas exageradas.',
      myInitialUnderstanding:
        'Antes de abrir comentários, chama atenção que Deus não pede rituais impossíveis, mas uma vida íntegra que une justiça concreta, amor fiel e humildade cotidiana.',
      myQuestions:
        'Como a palavra traduzida por "misericórdia" ou "fidelidade" aqui se conecta ao conceito hebraico de hesed?',
      theologicalInterpretation:
        'Espiritualidade bíblica jamais separa adoração vertical de ética horizontal.',
      crossReferencesText: 'Deuteronômio 10:12–13; Amós 5:21–24; Mateus 23:23',
      commentatorsNotes:
        'Gordon Fee destaca que os profetas funcionam como "promotores da aliança" lembrando Israel dos termos já estabelecidos no Pentateuco.',
      researchNext: 'Comparar Miqueias 6 com Isaías 1:11–17.',
      isFavorite: true,
    },
  ],
  customCrossRefs: [],
  customDictionary: [],
  customReferences: [],
  translationComparisons: [
    {
      id: 'tcomp-1',
      passage: 'Romanos 12:2',
      entries: [
        {
          translation: 'ARA / NAA (mais literal)',
          text: 'Cole ou digite aqui o texto da sua Bíblia ARA/NAA para comparar termos-chave como "século" e "renovação da mente".',
        },
        {
          translation: 'NVI / NVT (equivalência dinâmica)',
          text: 'Cole ou digite aqui a tradução NVI/NVT para observar como "padrão deste mundo" e "transformados" são vertidos em português contemporâneo.',
        },
      ],
      observation:
        'Nota metodológica: traduções mais literais (ARA/NAA) preservam melhor a estrutura original para estudo de palavras; traduções dinâmicas (NVI/NVT) ajudam a captar o fluxo natural do sentido.',
      updatedAt: '2026-12-01',
    },
  ],
}
