export type MoodType =
  | 'radiante'
  | 'sereno'
  | 'neutro'
  | 'cansado'
  | 'sobrecarregado'

export type BaseShiftStatus = 'folga' | 'plantao'

export type OverrideShiftStatus =
  | 'plantao'
  | 'folga'
  | 'ferias'
  | 'troca_plantao'
  | 'troca_folga'

export type ShiftType = 'diurno' | 'noturno' | 'personalizado'

export type TaskPriority = 'alta' | 'media' | 'baixa'

export type HabitScope = 'todos' | 'folga' | 'plantao'

export type NavTab =
  | 'inicio'
  | 'rotina'
  | 'biblioteca'
  | 'explorar'
  | 'biblia'
  | 'criacao'
  | 'acervo'
  | 'diario'
  | 'progresso'
  | 'ajustes'

export interface ScheduleRuleChange {
  id: string
  effectiveFrom: string // YYYY-MM-DD (a partir desta data aplica a nova regra sem alterar o passado)
  referenceDate: string // YYYY-MM-DD
  referenceStatus: BaseShiftStatus
  note?: string
}

export interface ShiftSettings {
  referenceDate: string // YYYY-MM-DD (padrão: '2026-12-01')
  referenceStatus: BaseShiftStatus // padrão: 'folga'
  shiftType: ShiftType
  shiftStartTime: string // HH:mm
  shiftEndTime: string // HH:mm
  scheduleHistory?: ScheduleRuleChange[] // regras futuras opcionais que preservam dias anteriores
}

export interface UserProfile {
  id: string
  displayName: string
  shiftSettings: ShiftSettings
}

export interface JournalEntry {
  id: string
  entryDate: string // YYYY-MM-DD
  title: string
  content: string
  gratitude: string
  highlights: string
  mood: MoodType | null
  energy: number | null // 1..5
  isFavorite: boolean
  tags: string[]
  category?: string
  updatedAt: string
}

export interface DailyTask {
  id: string
  taskDate: string // YYYY-MM-DD
  text: string
  completed: boolean
  priority: TaskPriority
  position: number
}

export interface Habit {
  id: string
  name: string
  category: string
  scheduleScope: HabitScope
  accentColor: string
  archived: boolean
  createdAt: string
}

export interface HabitLog {
  id: string
  habitId: string
  logDate: string // YYYY-MM-DD
  completed: boolean
}

export interface ShiftOverride {
  id: string
  overrideDate: string // YYYY-MM-DD
  status: OverrideShiftStatus
  note: string
}

// =============================================================================
// 2. ROTINA INTELIGENTE (GRADE DE FOLGAS POR DIA DA SEMANA + FLEXIBILIDADE)
// =============================================================================

export type RoutineBlockCategory =
  | 'cuidado'
  | 'biblia'
  | 'exercicio'
  | 'casa'
  | 'estudo'
  | 'pausa'
  | 'livre'
  | 'familia'
  | 'espontaneo'
  | 'trabalho'

export interface RoutineBlock {
  id: string
  startTime: string // HH:mm ou '' quando livre
  endTime: string // HH:mm ou '' quando aberto ("em diante")
  title: string
  category: RoutineBlockCategory
  disciplineId?: string // vínculo direto com a Biblioteca de Conhecimento
  optional?: boolean
  notes?: string
  status?: 'pendente' | 'concluido' | 'pulado'
  spontaneous?: boolean
  reminderEnabled?: boolean // true por padrão; false silencia apenas esta atividade
}

// 0 = Domingo, 1 = Segunda, ..., 6 = Sábado
export type WeekdayNumber = 0 | 1 | 2 | 3 | 4 | 5 | 6

export type WeeklyOffSchedule = Record<WeekdayNumber, RoutineBlock[]>

export interface DayRoutineOverride {
  isoDate: string
  isFreeDay?: boolean // "Ter um dia livre sem receber cobranças"
  customBlocks?: RoutineBlock[]
  workNotes?: string // compromissos excepcionais em dia de trabalho
  updatedAt: string
}

export interface RoutineState {
  weeklyTemplate: WeeklyOffSchedule
  dayOverrides: Record<string, DayRoutineOverride>
}

// =============================================================================
// 4, 5, 6. BIBLIOTECA DE CONHECIMENTO, AULAS 3 ETAPAS, CULTURA POP & IDIOMAS
// =============================================================================

export type ExerciseKind =
  | 'multipla_escolha'
  | 'aberta'
  | 'observacao'
  | 'comparacao'
  | 'associacao'
  | 'proprias_palavras'

export interface LessonExercise {
  id: string
  kind: ExerciseKind
  prompt: string
  options?: string[]
  correctOptionIndex?: number
  explanation?: string
  pairs?: { left: string; right: string }[]
  userAnswer?: string
  selectedOptionIndex?: number
  completed?: boolean
}

export interface StudyResourceLink {
  id: string
  title: string
  kind: 'artigo' | 'video' | 'livro' | 'documentario' | 'site' | 'referencia'
  url?: string
  note?: string
}

export type ReviewMasteryStatus = 'para_revisar' | 'em_andamento' | 'dominado'

export interface StudyLesson {
  id: string
  title: string
  durationMinutes: number
  learnContent: string
  factsVsInterpretations?: string
  observePrompt: string
  popCultureConnection?: string
  exercises: LessonExercise[]
  resources: StudyResourceLink[]
  personalNotes: string
  completed: boolean
  completedAt?: string
  mastery: ReviewMasteryStatus
  lastReviewedAt?: string
  nextReviewDate?: string
  isFavorite?: boolean
}

export interface StudyModule {
  id: string
  title: string
  description: string
  lessons: StudyLesson[]
}

export interface Discipline {
  id: string
  name: string
  subtitle: string
  description: string
  accentColor: string
  category:
    | 'moda'
    | 'historia'
    | 'geopolitica'
    | 'fotografia'
    | 'comunicacao'
    | 'idiomas'
    | 'personalizada'
  isLanguage?: 'fr' | 'en'
  modules: StudyModule[]
  booksAndReferences: StudyResourceLink[]
  generalNotes: string
  tags: string[]
  isCustom?: boolean
}

export interface LanguageVocabItem {
  id: string
  language: 'fr' | 'en'
  term: string
  translation: string
  pronunciationHint: string
  example: string
  category: 'vocabulario' | 'expressao' | 'gramatica' | 'cultura'
  mastered: boolean
  createdAt: string
}

export interface LanguageDialogue {
  id: string
  language: 'fr' | 'en'
  title: string
  context: string
  lines: { speaker: string; text: string; translation: string }[]
  createdAt: string
}

export interface LanguagesState {
  vocab: LanguageVocabItem[]
  dialogues: LanguageDialogue[]
}

export interface PopCultureCase {
  id: string
  artistOrWork: string
  category: string
  title: string
  whatToObserve: string
  conceptsStudied: string[]
  relatedDisciplineIds: string[]
  guidingQuestions: string[]
  personalAnalysis: string
  isFavorite?: boolean
}

// =============================================================================
// 7, 8, 9, 10, 11, 12. CULTURA, OBSERVAÇÕES, LAB CRIATIVO, LINHA DO TEMPO, MAPA
// =============================================================================

export interface CulturalRadarItem {
  id: string
  name: string
  category:
    | 'Revista de Moda'
    | 'Publicação Digital'
    | 'Museu & Exposição'
    | 'Fotografia'
    | 'Documentário & Cinema'
    | 'Música & Cultura Pop'
    | 'Ferramenta de Estudo'
    | 'Referência Artística'
  summary: string
  whyWorthKnowing: string
  whatYouCanLearn: string
  relatedDisciplineIds: string[]
  url?: string
  verifiedNote: string
  isFavorite?: boolean
  isCustom?: boolean
}

export type ObservationKind =
  | 'Roupa na rua'
  | 'Propaganda'
  | 'Cena de série / filme'
  | 'Frase de música'
  | 'Notícia'
  | 'Reflexão bíblica'
  | 'Ideia fotográfica'
  | 'Outro'

export interface ObservationEntry {
  id: string
  createdAt: string
  title: string
  kind: ObservationKind
  content: string
  quote?: string
  url?: string
  imageDataUrl?: string
  relatedDisciplineId?: string
  tags: string[]
  isFavorite: boolean
}

export interface CreativeLabItem {
  id: string
  title: string
  kind:
    | 'Editorial de Moda'
    | 'Direção de Arte'
    | 'Série Fotográfica'
    | 'Capa de Revista'
    | 'Identidade Visual'
    | 'Releitura de Campanha'
    | 'Moodboard'
    | 'Experimento Livre'
  concept: string
  palette: string[]
  references: { id: string; label: string; url?: string; imageDataUrl?: string }[]
  notes: string
  status: 'rascunho' | 'em_exploracao' | 'concluido'
  isFavorite: boolean
  updatedAt: string
}

export interface TimelineEvent {
  id: string
  period: string
  decade: string
  yearLabel: string
  region: 'Global' | 'Europa' | 'Brasil' | 'Américas' | 'Ásia & Oriente Médio'
  title: string
  summary: string
  culturalConnections: { area: string; detail: string }[]
  relatedDisciplineIds: string[]
  causalityNote: string
}

export interface ConnectionNode {
  id: string
  title: string
  subtitle: string
  category: string
  summary: string
  links: {
    area: string
    disciplineId?: string
    insight: string
  }[]
  savedInsight?: string
  isCustom?: boolean
}

export interface DailyCuriosity {
  id: string
  area: string
  title: string
  summary: string
  context: string
  source: string
  deepDiveSuggestion: string
  relatedDisciplineId?: string
}

// =============================================================================
// 13. BIBLIOTECA BÍBLICA E ESTUDOS TEOLÓGICOS
// =============================================================================

export interface BibleBookInfo {
  id: string
  name: string
  testament: 'AT' | 'NT'
  canonicalOrder: number
  chronologicalPeriod: string
  genre: string
  authorshipNote: string
  themes: string[]
  summary: string
}

export interface BibleCrossReference {
  id: string
  passage: string
  location: string
  surroundingContext: string
  historicalContext: string
  relatedPassages: { ref: string; testament: 'AT' | 'NT'; connection: string }[]
  thematicNote: string
  isCustom?: boolean
}

export interface BibleDictionaryTerm {
  id: string
  term: string
  originalWord?: string
  definition: string
  theologicalContext: string
  keyPassages: string[]
  isCustom?: boolean
}

export interface BibleAtlasRegion {
  id: string
  name: string
  period: string
  geography: string
  culturalContext: string
  keyEvents: string[]
}

export interface BibleTheologicalReference {
  id: string
  title: string
  authorOrSource: string
  kind: 'Livro' | 'Coletivo / Canal' | 'Comentário' | 'História da Igreja' | 'Hermenêutica'
  traditionContext: string
  description: string
  url?: string
  isCustom?: boolean
}

export interface BibleStudyNote {
  id: string
  createdAt: string
  updatedAt: string
  title: string
  passage: string
  bookName: string
  topicTag: string
  // 5 camadas separadas (Seção 13.4)
  biblicalText: string
  translationUsed: string
  historicalContext: string
  myInitialUnderstanding: string
  myQuestions: string
  theologicalInterpretation: string
  crossReferencesText: string
  commentatorsNotes: string
  researchNext: string
  isFavorite: boolean
}

export interface TranslationComparison {
  id: string
  passage: string
  entries: { translation: string; text: string }[]
  observation: string
  updatedAt: string
}

export interface BibleState {
  studies: BibleStudyNote[]
  customCrossRefs: BibleCrossReference[]
  customDictionary: BibleDictionaryTerm[]
  customReferences: BibleTheologicalReference[]
  translationComparisons: TranslationComparison[]
}

// =============================================================================
// 14, 15, 16, 18, 19. CURSOS, BIBLIOTECA PESSOAL, PROJETOS, REVISÃO, PROGRESSO
// =============================================================================

export interface CourseLesson {
  id: string
  title: string
  completed: boolean
  notes?: string
}

export interface CourseModule {
  id: string
  title: string
  lessons: CourseLesson[]
}

export interface ExternalCourse {
  id: string
  name: string
  platform: string
  instructor: string
  url: string
  category: string
  pricing: 'gratuito' | 'pago'
  description: string
  modules: CourseModule[]
  materials: string
  notes: string
  certificateStatus: 'nao_aplicavel' | 'em_andamento' | 'emitido'
  certificateUrl?: string
  status: 'quero_fazer' | 'em_andamento' | 'concluido' | 'pausado'
  isFavorite: boolean
  updatedAt: string
}

export type PersonalMediaCategory =
  | 'Livro'
  | 'Documentário'
  | 'Filme'
  | 'Série'
  | 'Vídeo'
  | 'Artigo'
  | 'Site'
  | 'Revista'
  | 'Fotografia'
  | 'Referência Visual'
  | 'Material de Estudo'

export type PersonalMediaStatus =
  | 'quero_consumir'
  | 'em_andamento'
  | 'concluido'
  | 'pesquisar_depois'

export interface PersonalLibraryItem {
  id: string
  title: string
  creator: string
  category: PersonalMediaCategory
  subject: string
  status: PersonalMediaStatus
  rating: number | null // 1..5
  url?: string
  imageDataUrl?: string
  notes: string
  tags: string[]
  isFavorite: boolean
  updatedAt: string
}

export interface ProjectStep {
  id: string
  text: string
  completed: boolean
}

export interface PersonalProject {
  id: string
  name: string
  kind: 'Pessoal' | 'Criativo' | 'Profissional' | 'Experimental' | 'Estudos'
  description: string
  objectives: string
  steps: ProjectStep[]
  references: { id: string; label: string; url?: string }[]
  notes: string
  imageDataUrl?: string
  status: 'ideia' | 'em_andamento' | 'pausado' | 'concluido'
  isFavorite: boolean
  history: { id: string; date: string; note: string }[]
  updatedAt: string
}

export interface StudySessionLog {
  id: string
  date: string // YYYY-MM-DD
  disciplineId: string
  disciplineName: string
  minutes: number
  topic: string
}

export interface NotificationPreferences {
  enabled: boolean
  leadMinutes: number // padrão: 5 minutos antes
  scope: 'todas' | 'categorias'
  enabledCategories: RoutineBlockCategory[]
  includeWorkDays: boolean
  webPushEnabled: boolean
}

export interface ScheduledReminder {
  key: string
  isoDate: string
  blockId: string
  activityTitle: string
  startTime: string // HH:mm
  category: RoutineBlockCategory
  disciplineId?: string
  leadMinutes: number
  fireAtMs: number
  activityStartMs: number
  title: string
  body: string
  targetUrl: string
}

export type WorkShiftKind = 'normal' | 'extra'

export interface WorkShiftLog {
  isoDate: string // YYYY-MM-DD (chave única por dia)
  kind: WorkShiftKind // 'normal' (plantão habitual 12x36) | 'extra' (dia originalmente de folga trabalhado)
  plannedStartTime: string // HH:mm previsto na escala (para comparação)
  plannedEndTime: string // HH:mm previsto na escala
  actualStartTime: string // HH:mm real de entrada
  actualEndTime: string // HH:mm real de saída
  breakMinutes: number // intervalo em minutos (0 se não houve)
  notes: string // observações opcionais
  originallyOffDay: boolean // preservado no registro mesmo se a escala mudar no futuro
  updatedAt: string
}

export interface AppPreferences {
  notificationsEnabled: boolean
  reminderTime: string
  gentleMode: boolean
  learnedSummary: string // "O que eu aprendi até aqui?"
  notificationSettings?: NotificationPreferences
}

// =============================================================================
// ESTADO UNIFICADO DA PLATAFORMA
// =============================================================================

export interface JournalStoreData {
  profile: UserProfile
  entries: Record<string, JournalEntry>
  tasks: DailyTask[]
  habits: Habit[]
  habitLogs: Record<string, boolean>
  shiftOverrides: Record<string, ShiftOverride>
  workLogs: Record<string, WorkShiftLog>
  // Novos módulos integrados
  routine: RoutineState
  disciplines: Discipline[]
  languages: LanguagesState
  popCultureCases: PopCultureCase[]
  radarItems: CulturalRadarItem[]
  observations: ObservationEntry[]
  creativeLab: CreativeLabItem[]
  customConnections: ConnectionNode[]
  bible: BibleState
  courses: ExternalCourse[]
  personalLibrary: PersonalLibraryItem[]
  projects: PersonalProject[]
  studySessions: StudySessionLog[]
  preferences: AppPreferences
}

export type SyncMode = 'local' | 'cloud'

export type SyncStatus = 'idle' | 'saving' | 'saved' | 'error'

export interface CloudUser {
  id: string
  email: string
  displayName: string
}
