import type { RoutineBlock, WeeklyOffSchedule } from '../types/journal'

export const DEFAULT_WEEKLY_OFF_SCHEDULE: WeeklyOffSchedule = {
  // 1 = SEGUNDA-FEIRA — FOLGA
  1: [
    {
      id: 'seg-1',
      startTime: '07:45',
      endTime: '08:10',
      title: 'Despertar, água e pré-treino leve',
      category: 'cuidado',
    },
    {
      id: 'seg-2',
      startTime: '08:10',
      endTime: '08:30',
      title: 'Momento da Bíblia',
      category: 'biblia',
    },
    {
      id: 'seg-3',
      startTime: '08:30',
      endTime: '09:00',
      title: 'Exercício físico',
      category: 'exercicio',
    },
    {
      id: 'seg-4',
      startTime: '09:00',
      endTime: '11:45',
      title: 'Faxina pesada e banho',
      category: 'casa',
    },
    {
      id: 'seg-5',
      startTime: '11:45',
      endTime: '13:30',
      title: 'Almoço e descanso',
      category: 'pausa',
    },
    {
      id: 'seg-6',
      startTime: '13:30',
      endTime: '14:30',
      title: 'História Geral e Geopolítica',
      category: 'estudo',
      disciplineId: 'historia-geral',
    },
    {
      id: 'seg-7',
      startTime: '14:30',
      endTime: '14:45',
      title: 'Pausa',
      category: 'pausa',
    },
    {
      id: 'seg-8',
      startTime: '14:45',
      endTime: '15:50',
      title: 'Moda, História e Economia',
      category: 'estudo',
      disciplineId: 'moda-fashion',
    },
    {
      id: 'seg-9',
      startTime: '15:50',
      endTime: '16:40',
      title: 'Intervalo da tarde',
      category: 'pausa',
    },
    {
      id: 'seg-10',
      startTime: '16:40',
      endTime: '17:00',
      title: 'Inglês — séries e vocabulário',
      category: 'estudo',
      disciplineId: 'ingles',
    },
    {
      id: 'seg-11',
      startTime: '17:00',
      endTime: '',
      title: 'Tempo livre',
      category: 'livre',
      optional: true,
    },
  ],

  // 2 = TERÇA-FEIRA — FOLGA
  2: [
    {
      id: 'ter-1',
      startTime: '07:45',
      endTime: '08:10',
      title: 'Despertar, água e pré-treino leve',
      category: 'cuidado',
    },
    {
      id: 'ter-2',
      startTime: '08:10',
      endTime: '08:30',
      title: 'Momento da Bíblia',
      category: 'biblia',
    },
    {
      id: 'ter-3',
      startTime: '08:30',
      endTime: '09:00',
      title: 'Exercício físico',
      category: 'exercicio',
    },
    {
      id: 'ter-4',
      startTime: '09:00',
      endTime: '11:00',
      title: 'Faxina leve e banho',
      category: 'casa',
    },
    {
      id: 'ter-5',
      startTime: '11:00',
      endTime: '11:45',
      title: 'Leitura livre no Kindle',
      category: 'livre',
    },
    {
      id: 'ter-6',
      startTime: '11:45',
      endTime: '13:30',
      title: 'Almoço e descanso',
      category: 'pausa',
    },
    {
      id: 'ter-7',
      startTime: '13:30',
      endTime: '14:30',
      title: 'Fotografia e Olhar Visual',
      category: 'estudo',
      disciplineId: 'fotografia',
    },
    {
      id: 'ter-8',
      startTime: '14:30',
      endTime: '14:45',
      title: 'Pausa',
      category: 'pausa',
    },
    {
      id: 'ter-9',
      startTime: '14:45',
      endTime: '15:50',
      title: 'Francês na Prática',
      category: 'estudo',
      disciplineId: 'frances',
    },
    {
      id: 'ter-10',
      startTime: '15:50',
      endTime: '16:40',
      title: 'Intervalo',
      category: 'pausa',
    },
    {
      id: 'ter-11',
      startTime: '16:40',
      endTime: '17:00',
      title: 'Projetos Pessoais e Tecnologia',
      category: 'livre',
    },
    {
      id: 'ter-12',
      startTime: '17:00',
      endTime: '',
      title: 'Tempo livre',
      category: 'livre',
      optional: true,
    },
  ],

  // 3 = QUARTA-FEIRA — FOLGA
  3: [
    {
      id: 'qua-1',
      startTime: '07:45',
      endTime: '08:10',
      title: 'Despertar',
      category: 'cuidado',
    },
    {
      id: 'qua-2',
      startTime: '08:10',
      endTime: '08:30',
      title: 'Momento da Bíblia',
      category: 'biblia',
    },
    {
      id: 'qua-3',
      startTime: '08:30',
      endTime: '09:00',
      title: 'Exercício físico',
      category: 'exercicio',
    },
    {
      id: 'qua-4',
      startTime: '09:00',
      endTime: '11:00',
      title: 'Faxina leve e banho',
      category: 'casa',
    },
    {
      id: 'qua-5',
      startTime: '11:00',
      endTime: '11:45',
      title: 'Inglês — listening e vocabulário',
      category: 'estudo',
      disciplineId: 'ingles',
    },
    {
      id: 'qua-6',
      startTime: '11:45',
      endTime: '13:30',
      title: 'Almoço e descanso',
      category: 'pausa',
    },
    {
      id: 'qua-7',
      startTime: '13:30',
      endTime: '14:30',
      title: 'Moda e Leitura de Imagem',
      category: 'estudo',
      disciplineId: 'moda-fashion',
    },
    {
      id: 'qua-8',
      startTime: '14:30',
      endTime: '14:45',
      title: 'Pausa',
      category: 'pausa',
    },
    {
      id: 'qua-9',
      startTime: '14:45',
      endTime: '15:50',
      title: 'Fotografia e Estética Visual',
      category: 'estudo',
      disciplineId: 'fotografia',
    },
    {
      id: 'qua-10',
      startTime: '15:50',
      endTime: '16:40',
      title: 'Intervalo',
      category: 'pausa',
    },
    {
      id: 'qua-11',
      startTime: '16:40',
      endTime: '17:00',
      title: 'História Geral e Curiosidades',
      category: 'estudo',
      disciplineId: 'historia-geral',
    },
    {
      id: 'qua-12',
      startTime: '17:00',
      endTime: '',
      title: 'Tempo livre',
      category: 'livre',
      optional: true,
    },
  ],

  // 4 = QUINTA-FEIRA — FOLGA
  4: [
    {
      id: 'qui-1',
      startTime: '07:45',
      endTime: '08:10',
      title: 'Despertar',
      category: 'cuidado',
    },
    {
      id: 'qui-2',
      startTime: '08:10',
      endTime: '08:30',
      title: 'Momento da Bíblia',
      category: 'biblia',
    },
    {
      id: 'qui-3',
      startTime: '08:30',
      endTime: '09:00',
      title: 'Exercício físico',
      category: 'exercicio',
    },
    {
      id: 'qui-4',
      startTime: '09:00',
      endTime: '11:00',
      title: 'Faxina leve e banho',
      category: 'casa',
    },
    {
      id: 'qui-5',
      startTime: '11:00',
      endTime: '11:45',
      title: 'Leitura livre',
      category: 'livre',
    },
    {
      id: 'qui-6',
      startTime: '11:45',
      endTime: '13:30',
      title: 'Almoço e descanso',
      category: 'pausa',
    },
    {
      id: 'qui-7',
      startTime: '13:30',
      endTime: '14:30',
      title: 'Comunicação e Atualidades',
      category: 'estudo',
      disciplineId: 'comunicacao-cultura',
    },
    {
      id: 'qui-8',
      startTime: '14:30',
      endTime: '14:45',
      title: 'Pausa',
      category: 'pausa',
    },
    {
      id: 'qui-9',
      startTime: '14:45',
      endTime: '15:50',
      title: 'Francês e Imersão Pop',
      category: 'estudo',
      disciplineId: 'frances',
    },
    {
      id: 'qui-10',
      startTime: '15:50',
      endTime: '16:40',
      title: 'Intervalo',
      category: 'pausa',
    },
    {
      id: 'qui-11',
      startTime: '16:40',
      endTime: '17:00',
      title: 'Ateliê do Quarto e Bem-Estar',
      category: 'cuidado',
    },
    {
      id: 'qui-12',
      startTime: '17:00',
      endTime: '',
      title: 'Tempo livre',
      category: 'livre',
      optional: true,
    },
  ],

  // 5 = SEXTA-FEIRA — FOLGA
  5: [
    {
      id: 'sex-1',
      startTime: '07:45',
      endTime: '08:10',
      title: 'Despertar',
      category: 'cuidado',
    },
    {
      id: 'sex-2',
      startTime: '08:10',
      endTime: '08:30',
      title: 'Momento da Bíblia',
      category: 'biblia',
    },
    {
      id: 'sex-3',
      startTime: '08:30',
      endTime: '09:00',
      title: 'Exercício físico',
      category: 'exercicio',
    },
    {
      id: 'sex-4',
      startTime: '09:00',
      endTime: '11:45',
      title: 'Faxina pesada e banho',
      category: 'casa',
    },
    {
      id: 'sex-5',
      startTime: '11:45',
      endTime: '13:30',
      title: 'Almoço e descanso',
      category: 'pausa',
    },
    {
      id: 'sex-6',
      startTime: '13:30',
      endTime: '14:30',
      title: 'Francês do Zero e Inglês',
      category: 'estudo',
      disciplineId: 'frances',
    },
    {
      id: 'sex-7',
      startTime: '14:30',
      endTime: '14:45',
      title: 'Pausa',
      category: 'pausa',
    },
    {
      id: 'sex-8',
      startTime: '14:45',
      endTime: '15:50',
      title: 'Moda e Cultura Pop',
      category: 'estudo',
      disciplineId: 'moda-fashion',
    },
    {
      id: 'sex-9',
      startTime: '15:50',
      endTime: '16:40',
      title: 'Intervalo',
      category: 'pausa',
    },
    {
      id: 'sex-10',
      startTime: '16:40',
      endTime: '17:00',
      title: 'Fechamento leve da semana e registro de três descobertas',
      category: 'livre',
    },
    {
      id: 'sex-11',
      startTime: '17:00',
      endTime: '',
      title: 'Tempo livre',
      category: 'livre',
      optional: true,
    },
  ],

  // 6 = SÁBADO — FOLGA (dia livre, sem aulas obrigatórias)
  6: [
    {
      id: 'sab-1',
      startTime: '',
      endTime: '',
      title: 'Despertar livre, sem grade rígida',
      category: 'livre',
      optional: true,
    },
    {
      id: 'sab-2',
      startTime: '',
      endTime: '',
      title: 'Arrumação da casa (se necessário)',
      category: 'casa',
      optional: true,
    },
    {
      id: 'sab-3',
      startTime: '',
      endTime: '',
      title: 'Exercício físico opcional',
      category: 'exercicio',
      optional: true,
    },
    {
      id: 'sab-4',
      startTime: '',
      endTime: '',
      title: 'Tarde e noite livres',
      category: 'livre',
      optional: true,
    },
  ],

  // 0 = DOMINGO — FOLGA (descanso e convivência familiar)
  0: [
    {
      id: 'dom-1',
      startTime: '08:10',
      endTime: '08:30',
      title: 'Leitura bíblica (opcional, no horário habitual)',
      category: 'biblia',
      optional: true,
    },
    {
      id: 'dom-2',
      startTime: '09:30',
      endTime: '11:30',
      title: 'Igreja pela manhã',
      category: 'familia',
    },
    {
      id: 'dom-3',
      startTime: '12:00',
      endTime: '17:30',
      title: 'Tempo com meus pais e descanso',
      category: 'familia',
    },
    {
      id: 'dom-4',
      startTime: '18:30',
      endTime: '20:30',
      title: 'Igreja à noite',
      category: 'familia',
    },
  ],
}

export function createWorkDayDefaultBlocks(
  startTime: string,
  endTime: string,
  options?: {
    isExtraShift?: boolean
    breakMinutes?: number
    overtimeText?: string
  },
): RoutineBlock[] {
  const isExtra = Boolean(options?.isExtraShift)
  const breakSuffix =
    options?.breakMinutes && options.breakMinutes > 0
      ? ` · intervalo ${options.breakMinutes} min`
      : ''
  const overtimeSuffix = options?.overtimeText
    ? ` · +${options.overtimeText} excedente`
    : ''

  return [
    {
      id: 'work-shift',
      startTime,
      endTime,
      title: isExtra
        ? `Plantão Extra (${startTime}–${endTime}${breakSuffix})`
        : `Jornada de Trabalho 12×36 (${startTime}–${endTime}${breakSuffix}${overtimeSuffix})`,
      category: 'trabalho',
      notes: isExtra
        ? 'Dia originalmente de folga trabalhado como plantão extra. Grade de estudos suspensa para evitar sobrecarga.'
        : 'Dia dedicado ao trabalho. Nenhuma aula obrigatória é cobrada hoje.',
    },
    {
      id: 'work-rest',
      startTime: endTime,
      endTime: '',
      title: options?.overtimeText || isExtra
        ? 'Descanso prioritário, alimentação e sono pós-plantão'
        : 'Descanso e recuperação pós-turno',
      category: 'cuidado',
      optional: true,
    },
  ]
}

export const WEEKDAY_NAMES_PT: Record<number, string> = {
  0: 'Domingo',
  1: 'Segunda-feira',
  2: 'Terça-feira',
  3: 'Quarta-feira',
  4: 'Quinta-feira',
  5: 'Sexta-feira',
  6: 'Sábado',
}
