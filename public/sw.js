// =============================================================================
// The Journal — Service Worker (PWA + Notificações em Segundo Plano + Web Push)
// =============================================================================

const CACHE_NAME = 'the-journal-shell-v2'
const IDB_NAME = 'the-journal-reminders-db'
const IDB_STORE = 'state'
const MAX_LATE_TOLERANCE_MS = 90 * 1000

let swTimer = null

// -----------------------------------------------------------------------------
// IndexedDB leve dentro do Service Worker (persiste agendamentos e deduplicação)
// -----------------------------------------------------------------------------
function openStateDb() {
  return new Promise((resolve, reject) => {
    const req = indexedDB.open(IDB_NAME, 1)
    req.onupgradeneeded = () => {
      const db = req.result
      if (!db.objectStoreNames.contains(IDB_STORE)) {
        db.createObjectStore(IDB_STORE)
      }
    }
    req.onsuccess = () => resolve(req.result)
    req.onerror = () => reject(req.error)
  })
}

async function idbGet(key) {
  try {
    const db = await openStateDb()
    return await new Promise((resolve, reject) => {
      const tx = db.transaction(IDB_STORE, 'readonly')
      const req = tx.objectStore(IDB_STORE).get(key)
      req.onsuccess = () => resolve(req.result)
      req.onerror = () => reject(req.error)
    })
  } catch {
    return undefined
  }
}

async function idbSet(key, value) {
  try {
    const db = await openStateDb()
    await new Promise((resolve, reject) => {
      const tx = db.transaction(IDB_STORE, 'readwrite')
      tx.objectStore(IDB_STORE).put(value, key)
      tx.oncomplete = () => resolve()
      tx.onerror = () => reject(tx.error)
    })
  } catch {
    // Ignora falha em ambiente restrito
  }
}

// -----------------------------------------------------------------------------
// Ciclo de vida do Service Worker
// -----------------------------------------------------------------------------
self.addEventListener('install', (event) => {
  self.skipWaiting()
  event.waitUntil(
    caches
      .open(CACHE_NAME)
      .then((cache) => cache.addAll(['./', './manifest.webmanifest'])),
  )
})

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(
          keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)),
        ),
      )
      .then(() => self.clients.claim())
      .then(() => checkAndScheduleReminders()),
  )
})

self.addEventListener('fetch', (event) => {
  const req = event.request
  if (req.method !== 'GET') return
  const url = new URL(req.url)
  if (url.origin !== self.location.origin) return

  event.respondWith(
    fetch(req)
      .then((res) => {
        if (res.ok) {
          const copy = res.clone()
          caches.open(CACHE_NAME).then((cache) => cache.put(req, copy))
        }
        return res
      })
      .catch(() =>
        caches.match(req).then((cached) => cached || caches.match('./')),
      ),
  )
})

// -----------------------------------------------------------------------------
// Motor de Lembretes no Service Worker (Segundo Plano + Anti-Duplicidade)
// -----------------------------------------------------------------------------
async function showJournalNotification(payload) {
  const sentMap = (await idbGet('sentKeys')) || {}
  const tag = payload.tag || payload.key || `the-journal-${Date.now()}`

  if (payload.key && sentMap[payload.key]) {
    return false
  }

  // Proteção anti-atraso: nunca dispara lembrete antigo que perdeu a finalidade
  const now = Date.now()
  if (
    typeof payload.fireAtMs === 'number' &&
    now - payload.fireAtMs > MAX_LATE_TOLERANCE_MS
  ) {
    if (payload.key) {
      sentMap[payload.key] = now
      await idbSet('sentKeys', sentMap)
    }
    return false
  }
  if (
    typeof payload.activityStartMs === 'number' &&
    now >= payload.activityStartMs
  ) {
    return false
  }

  if (payload.key) {
    sentMap[payload.key] = now
    // Limpa registros com mais de 7 dias
    const cutoff = now - 7 * 24 * 60 * 60 * 1000
    for (const k of Object.keys(sentMap)) {
      if (sentMap[k] < cutoff) delete sentMap[k]
    }
    await idbSet('sentKeys', sentMap)
  }

  await self.registration.showNotification(payload.title || 'The Journal', {
    body: payload.body || '',
    icon: './icon-192.png',
    badge: './icon-192.png',
    tag,
    renotify: false,
    vibrate: [140, 60, 140],
    data: {
      url: payload.url || payload.targetUrl || './',
      isoDate: payload.isoDate || '',
      blockId: payload.blockId || '',
      disciplineId: payload.disciplineId || '',
    },
  })

  if (payload.key) {
    const clients = await self.clients.matchAll({
      type: 'window',
      includeUncontrolled: true,
    })
    for (const client of clients) {
      client.postMessage({ type: 'REMINDER_FIRED', key: payload.key })
    }
  }

  return true
}

async function checkAndScheduleReminders() {
  if (swTimer) {
    clearTimeout(swTimer)
    swTimer = null
  }

  if (typeof Notification !== 'undefined' && Notification.permission !== 'granted') {
    return
  }

  const reminders = (await idbGet('reminders')) || []
  const sentMap = (await idbGet('sentKeys')) || {}
  const now = Date.now()
  let nextDelayMs = null
  let sentUpdated = false

  for (const rem of reminders) {
    if (sentMap[rem.key]) continue
    if (rem.fireAtMs <= now) {
      if (now - rem.fireAtMs <= MAX_LATE_TOLERANCE_MS && now < rem.activityStartMs) {
        await showJournalNotification(rem)
      } else {
        sentMap[rem.key] = now
        sentUpdated = true
      }
    } else {
      const wait = rem.fireAtMs - now
      if (nextDelayMs === null || wait < nextDelayMs) {
        nextDelayMs = wait
      }
    }
  }

  if (sentUpdated) {
    await idbSet('sentKeys', sentMap)
  }

  if (nextDelayMs !== null) {
    // Revalida no máximo a cada 60s para resistir a drift de relógio/suspensão
    const sleepMs = Math.min(Math.max(1000, nextDelayMs), 60_000)
    swTimer = setTimeout(() => {
      checkAndScheduleReminders()
    }, sleepMs)
  }
}

self.addEventListener('message', (event) => {
  const data = event.data || {}
  if (data.type === 'SYNC_REMINDERS') {
    const list = Array.isArray(data.reminders) ? data.reminders : []
    event.waitUntil(
      idbSet('reminders', list).then(() => checkAndScheduleReminders()),
    )
  } else if (data.type === 'CLEAR_REMINDERS') {
    if (swTimer) {
      clearTimeout(swTimer)
      swTimer = null
    }
    event.waitUntil(idbSet('reminders', []))
  } else if (data.type === 'MARK_SENT_KEYS') {
    const keys = Array.isArray(data.keys) ? data.keys : []
    if (keys.length > 0) {
      event.waitUntil(
        (async () => {
          const sentMap = (await idbGet('sentKeys')) || {}
          const now = Date.now()
          for (const k of keys) sentMap[k] = now
          await idbSet('sentKeys', sentMap)
        })(),
      )
    }
  } else if (data.type === 'SHOW_TEST_NOTIFICATION') {
    event.waitUntil(
      self.registration.showNotification(
        data.title || 'The Journal · Teste de Notificação',
        {
          body:
            data.body ||
            'Está quase na hora! Suas notificações reais do sistema estão ativas e funcionando.',
          icon: './icon-192.png',
          badge: './icon-192.png',
          tag: 'the-journal-test-notification',
          renotify: true,
          vibrate: [120, 60, 120],
          data: { url: './?tab=rotina' },
        },
      ),
    )
  } else if (data.type === 'CHECK_DUE_NOW') {
    event.waitUntil(checkAndScheduleReminders())
  }
})

// -----------------------------------------------------------------------------
// Web Push (acorda o dispositivo mesmo com o PWA completamente fechado no Android)
// -----------------------------------------------------------------------------
self.addEventListener('push', (event) => {
  let payload = {
    title: 'The Journal',
    body: 'Você tem uma atividade começando em breve.',
    tag: `the-journal-push-${Date.now()}`,
    url: './?tab=rotina',
  }

  if (event.data) {
    try {
      const parsed = event.data.json()
      payload = { ...payload, ...parsed, key: parsed.tag || parsed.key }
    } catch {
      payload.body = event.data.text()
    }
  }

  event.waitUntil(showJournalNotification(payload))
})

// -----------------------------------------------------------------------------
// Periodic Background Sync (quando suportado pelo Android Chrome PWA instalado)
// -----------------------------------------------------------------------------
self.addEventListener('periodicsync', (event) => {
  if (event.tag === 'the-journal-reminder-check') {
    event.waitUntil(checkAndScheduleReminders())
  }
})

// -----------------------------------------------------------------------------
// Clique na notificação: abre/foca o app direto na atividade correspondente
// -----------------------------------------------------------------------------
self.addEventListener('notificationclick', (event) => {
  event.notification.close()
  const notifData = event.notification.data || {}
  const targetUrl = notifData.url || './?tab=rotina'

  event.waitUntil(
    self.clients
      .matchAll({ type: 'window', includeUncontrolled: true })
      .then((windowClients) => {
        for (const client of windowClients) {
          if ('focus' in client) {
            client.postMessage({
              type: 'NOTIFICATION_NAVIGATE',
              isoDate: notifData.isoDate || '',
              blockId: notifData.blockId || '',
              disciplineId: notifData.disciplineId || '',
            })
            return client.focus()
          }
        }
        if (self.clients.openWindow) {
          return self.clients.openWindow(targetUrl)
        }
        return undefined
      }),
  )
})
