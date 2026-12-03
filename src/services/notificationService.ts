import type { ScheduledReminder } from '../types/journal'
import { evaluateDueReminders } from '../utils/reminderEngine'
import { supabase } from './supabaseClient'

const SENT_KEYS_STORAGE = 'the_journal_sent_reminders_v1'
const VAPID_PUBLIC_KEY = (import.meta.env.VITE_VAPID_PUBLIC_KEY ?? '').trim()

export const isWebPushConfigured = Boolean(VAPID_PUBLIC_KEY)

export interface NotificationEnvironment {
  supported: boolean
  serviceWorkerSupported: boolean
  pushSupported: boolean
  webPushConfigured: boolean
  permission: NotificationPermission | 'unsupported'
  isStandalonePwa: boolean
  isAndroid: boolean
  isIos: boolean
}

export function getNotificationEnvironment(): NotificationEnvironment {
  if (typeof window === 'undefined') {
    return {
      supported: false,
      serviceWorkerSupported: false,
      pushSupported: false,
      webPushConfigured: isWebPushConfigured,
      permission: 'unsupported',
      isStandalonePwa: false,
      isAndroid: false,
      isIos: false,
    }
  }

  const supported = 'Notification' in window
  const serviceWorkerSupported = 'serviceWorker' in navigator
  const pushSupported = serviceWorkerSupported && 'PushManager' in window
  const ua = navigator.userAgent || ''
  const isAndroid = /Android/i.test(ua)
  const isIos = /iPhone|iPad|iPod/i.test(ua)
  const isStandalonePwa =
    window.matchMedia?.('(display-mode: standalone)').matches ||
    Boolean((navigator as { standalone?: boolean }).standalone)

  return {
    supported,
    serviceWorkerSupported,
    pushSupported,
    webPushConfigured: isWebPushConfigured,
    permission: supported ? Notification.permission : 'unsupported',
    isStandalonePwa,
    isAndroid,
    isIos,
  }
}

export async function requestOsNotificationPermission(): Promise<
  NotificationPermission | 'unsupported'
> {
  if (typeof window === 'undefined' || !('Notification' in window)) {
    return 'unsupported'
  }
  if (Notification.permission === 'granted') return 'granted'
  return Notification.requestPermission()
}

function loadSentKeys(): Record<string, number> {
  try {
    const raw = window.localStorage.getItem(SENT_KEYS_STORAGE)
    if (!raw) return {}
    const parsed = JSON.parse(raw) as Record<string, number>
    const cutoff = Date.now() - 7 * 24 * 60 * 60 * 1000
    const cleaned: Record<string, number> = {}
    for (const [k, ts] of Object.entries(parsed)) {
      if (typeof ts === 'number' && ts >= cutoff) cleaned[k] = ts
    }
    return cleaned
  } catch {
    return {}
  }
}

function markKeysHandled(keys: string[]): void {
  if (keys.length === 0) return
  try {
    const map = loadSentKeys()
    const now = Date.now()
    for (const k of keys) map[k] = now
    window.localStorage.setItem(SENT_KEYS_STORAGE, JSON.stringify(map))
  } catch {
    // Ignora falha em modo privado
  }
}

async function getReadyServiceWorker(): Promise<ServiceWorkerRegistration | null> {
  if (typeof navigator === 'undefined' || !('serviceWorker' in navigator)) {
    return null
  }
  try {
    const existing = await navigator.serviceWorker.getRegistration()
    if (existing?.active) return existing
    const reg = await navigator.serviceWorker.register('./sw.js')
    await navigator.serviceWorker.ready
    return reg
  } catch {
    return null
  }
}

/**
 * Dispara uma notificação REAL do sistema operacional via Service Worker (ou Notification API).
 * Nunca finge toast interno como notificação do sistema.
 */
export async function dispatchRealOsNotification(payload: {
  title: string
  body: string
  tag: string
  targetUrl?: string
  isoDate?: string
  blockId?: string
  disciplineId?: string
}): Promise<boolean> {
  if (typeof window === 'undefined' || !('Notification' in window)) return false
  if (Notification.permission !== 'granted') return false

  const reg = await getReadyServiceWorker()
  if (reg) {
    await reg.showNotification(payload.title, {
      body: payload.body,
      icon: './icon-192.png',
      badge: './icon-192.png',
      tag: payload.tag,
      data: {
        url: payload.targetUrl || './?tab=rotina',
        isoDate: payload.isoDate || '',
        blockId: payload.blockId || '',
        disciplineId: payload.disciplineId || '',
      },
    })
    return true
  }

  // Fallback direto da Web Notification API caso o SW não esteja ativo (ex: modo dev)
  const notif = new Notification(payload.title, {
    body: payload.body,
    icon: './icon-192.png',
    tag: payload.tag,
  })
  notif.onclick = () => {
    window.focus()
  }
  return true
}

export async function sendTestOsNotification(): Promise<{
  ok: boolean
  reason?: string
}> {
  if (typeof window === 'undefined' || !('Notification' in window)) {
    return {
      ok: false,
      reason: 'Este navegador não oferece suporte à API de Notificações do sistema.',
    }
  }
  if (Notification.permission === 'denied') {
    return {
      ok: false,
      reason:
        'As notificações estão bloqueadas nas configurações do navegador/dispositivo.',
    }
  }
  if (Notification.permission !== 'granted') {
    return {
      ok: false,
      reason: 'Conceda primeiro a permissão de notificações do sistema.',
    }
  }

  const sent = await dispatchRealOsNotification({
    title: 'The Journal · Lembrete de Teste',
    body: 'Está quase na hora! Suas notificações reais do sistema estão ativas e prontas para avisar suas atividades.',
    tag: 'the-journal-test-notification',
    targetUrl: './?tab=rotina',
  })

  return sent
    ? { ok: true }
    : { ok: false, reason: 'Não foi possível enviar a notificação do sistema.' }
}

/**
 * Sincroniza a fila de lembretes com o Service Worker (IndexedDB + timer de fundo)
 * e registra Periodic Background Sync quando suportado pelo Android PWA.
 */
export async function syncRemindersToServiceWorker(
  reminders: ScheduledReminder[],
): Promise<void> {
  const reg = await getReadyServiceWorker()
  if (!reg) return

  const worker = reg.active || reg.waiting || reg.installing
  if (worker) {
    worker.postMessage({
      type: reminders.length > 0 ? 'SYNC_REMINDERS' : 'CLEAR_REMINDERS',
      reminders,
    })
  }

  // Registra Periodic Background Sync quando disponível em Android Chrome PWA
  if (reminders.length > 0 && 'periodicSync' in reg) {
    try {
      const periodicSync = (
        reg as unknown as {
          periodicSync?: { register: (tag: string, opts: { minInterval: number }) => Promise<void> }
        }
      ).periodicSync
      await periodicSync?.register('the-journal-reminder-check', {
        minInterval: 15 * 60 * 1000,
      })
    } catch {
      // Permissão de periodic-background-sync pode não estar liberada; segue normalmente
    }
  }
}

export function markReminderKeyHandled(key: string): void {
  if (!key) return
  markKeysHandled([key])
}

async function notifyServiceWorkerSentKeys(keys: string[]): Promise<void> {
  if (keys.length === 0) return
  const reg = await getReadyServiceWorker()
  const worker = reg?.active || reg?.waiting || reg?.installing
  if (worker) {
    worker.postMessage({ type: 'MARK_SENT_KEYS', keys })
  }
}

/**
 * Avalia lembretes vencidos exatamente no momento atual, respeitando deduplicação
 * e janela máxima de atraso (sem disparar avisos expirados).
 */
export async function flushDueRemindersInPage(
  reminders: ScheduledReminder[],
): Promise<{ firedCount: number; nextFireInMs: number | null }> {
  if (
    typeof window === 'undefined' ||
    !('Notification' in window) ||
    Notification.permission !== 'granted'
  ) {
    return { firedCount: 0, nextFireInMs: null }
  }

  const sentMap = loadSentKeys()
  const sentSet = new Set(Object.keys(sentMap))
  const evaluation = evaluateDueReminders(reminders, Date.now(), sentSet)

  if (evaluation.expiredKeys.length > 0) {
    markKeysHandled(evaluation.expiredKeys)
    void notifyServiceWorkerSentKeys(evaluation.expiredKeys)
  }

  let firedCount = 0
  const newlySent: string[] = []
  for (const rem of evaluation.toFire) {
    // Marca imediatamente antes do await para evitar corrida entre chamadas concorrentes
    markKeysHandled([rem.key])
    const ok = await dispatchRealOsNotification({
      title: rem.title,
      body: rem.body,
      tag: rem.key,
      targetUrl: rem.targetUrl,
      isoDate: rem.isoDate,
      blockId: rem.blockId,
      disciplineId: rem.disciplineId,
    })
    if (ok) {
      newlySent.push(rem.key)
      firedCount++
    }
  }

  if (newlySent.length > 0) {
    void notifyServiceWorkerSentKeys(newlySent)
  }

  return { firedCount, nextFireInMs: evaluation.nextFireInMs }
}

// -----------------------------------------------------------------------------
// Web Push (VAPID) + Sincronização de Lembretes com Supabase (App 100% Fechado)
// -----------------------------------------------------------------------------

function urlBase64ToUint8Array(base64String: string): Uint8Array {
  const padding = '='.repeat((4 - (base64String.length % 4)) % 4)
  const base64 = (base64String + padding).replace(/-/g, '+').replace(/_/g, '/')
  const rawData = window.atob(base64)
  const outputArray = new Uint8Array(rawData.length)
  for (let i = 0; i < rawData.length; ++i) {
    outputArray[i] = rawData.charCodeAt(i)
  }
  return outputArray
}

export async function ensureWebPushSubscription(userId: string): Promise<{
  active: boolean
  reason?: string
}> {
  if (!isWebPushConfigured) {
    return {
      active: false,
      reason: 'Chave pública VAPID (VITE_VAPID_PUBLIC_KEY) ainda não configurada.',
    }
  }
  if (!supabase) {
    return { active: false, reason: 'Conta Supabase não conectada.' }
  }
  if (typeof Notification === 'undefined' || Notification.permission !== 'granted') {
    return { active: false, reason: 'Permissão de notificação não concedida.' }
  }

  const reg = await getReadyServiceWorker()
  if (!reg || !('pushManager' in reg)) {
    return {
      active: false,
      reason: 'Push API indisponível neste navegador.',
    }
  }

  try {
    let sub = await reg.pushManager.getSubscription()
    if (!sub) {
      const appServerKey = urlBase64ToUint8Array(VAPID_PUBLIC_KEY)
      sub = await reg.pushManager.subscribe({
        userVisibleOnly: true,
        applicationServerKey: appServerKey.buffer as ArrayBuffer,
      })
    }

    const json = sub.toJSON()
    if (!json.endpoint || !json.keys?.p256dh || !json.keys?.auth) {
      return { active: false, reason: 'Assinatura Push incompleta.' }
    }

    const { error } = await supabase.from('push_subscriptions').upsert(
      {
        user_id: userId,
        endpoint: json.endpoint,
        p256dh: json.keys.p256dh,
        auth: json.keys.auth,
        user_agent: navigator.userAgent.slice(0, 200),
      },
      { onConflict: 'user_id,endpoint' },
    )
    if (error) {
      return { active: false, reason: 'Tabela push_subscriptions ainda não criada no Supabase.' }
    }
    return { active: true }
  } catch {
    return {
      active: false,
      reason: 'Não foi possível registrar assinatura Web Push neste dispositivo.',
    }
  }
}

/**
 * Sincroniza a fila de lembretes futuros com a tabela scheduled_reminders no Supabase
 * (cancela automaticamente atividades excluídas/editadas/desativadas).
 */
export async function syncRemindersToSupabase(
  userId: string,
  reminders: ScheduledReminder[],
): Promise<void> {
  if (!supabase) return
  try {
    // Remove pendentes antigos que não pertencem mais à programação atual
    const activeKeys = new Set(reminders.map((r) => r.key))
    const { data: existingPending, error: fetchErr } = await supabase
      .from('scheduled_reminders')
      .select('id, reminder_key')
      .eq('user_id', userId)
      .eq('status', 'pending')

    if (fetchErr) return // Se tabela ainda não foi executada no SQL Editor, ignora silenciosamente

    const obsoleteIds = (existingPending ?? [])
      .filter((row: { id: string; reminder_key: string }) => !activeKeys.has(row.reminder_key))
      .map((row: { id: string }) => row.id)

    if (obsoleteIds.length > 0) {
      await supabase
        .from('scheduled_reminders')
        .update({ status: 'cancelled' })
        .in('id', obsoleteIds)
        .eq('user_id', userId)
    }

    if (reminders.length > 0) {
      await supabase.from('scheduled_reminders').upsert(
        reminders.map((r) => ({
          user_id: userId,
          reminder_key: r.key,
          iso_date: r.isoDate,
          block_id: r.blockId,
          title: r.title,
          body: r.body,
          target_url: r.targetUrl,
          fire_at: new Date(r.fireAtMs).toISOString(),
          activity_start_at: new Date(r.activityStartMs).toISOString(),
          status: 'pending',
        })),
        { onConflict: 'user_id,reminder_key', ignoreDuplicates: true },
      )
    }
  } catch {
    // Nunca quebra o app se o usuário ainda não rodou o SQL atualizado
  }
}

export function parseNotificationDeepLink(): {
  tab?: string
  date?: string
  blockId?: string
  disciplineId?: string
} | null {
  if (typeof window === 'undefined') return null
  const params = new URLSearchParams(window.location.search)
  const tab = params.get('tab') ?? undefined
  const date = params.get('date') ?? undefined
  const blockId = params.get('blockId') ?? undefined
  const disciplineId = params.get('disciplineId') ?? undefined
  if (!tab && !date && !blockId && !disciplineId) return null
  return { tab, date, blockId, disciplineId }
}
