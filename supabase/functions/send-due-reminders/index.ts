// =============================================================================
// Supabase Edge Function: send-due-reminders
// Dispara Web Push reais (VAPID) para Android/Desktop mesmo com o PWA fechado.
//
// Secrets necessários no Supabase Edge Functions:
//   - SUPABASE_URL (automático)
//   - SUPABASE_SERVICE_ROLE_KEY (automático)
//   - VAPID_PUBLIC_KEY
//   - VAPID_PRIVATE_KEY
//   - VAPID_SUBJECT (ex: mailto:contato@thejournal.app)
//
// Agendamento recomendado via pg_cron (a cada 1 minuto) chamando esta função.
// =============================================================================

import { createClient } from 'https://esm.sh/@supabase/supabase-js@2'
import webpush from 'npm:web-push@3.6.7'

const STALE_TOLERANCE_MS = 2 * 60 * 1000 // Nunca enviar lembrete atrasado (> 2 min)

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { status: 204 })
  }
  if (req.method !== 'POST' && req.method !== 'GET') {
    return new Response('Method Not Allowed', { status: 405 })
  }

  const supabaseUrl = Deno.env.get('SUPABASE_URL') ?? ''
  const serviceRoleKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') ?? ''
  const vapidPublicKey = Deno.env.get('VAPID_PUBLIC_KEY') ?? ''
  const vapidPrivateKey = Deno.env.get('VAPID_PRIVATE_KEY') ?? ''
  const vapidSubject = Deno.env.get('VAPID_SUBJECT') ?? 'mailto:the-journal@example.com'

  if (!supabaseUrl || !serviceRoleKey || !vapidPublicKey || !vapidPrivateKey) {
    return Response.json(
      { ok: false, error: 'Missing Supabase or VAPID secrets.' },
      { status: 500 },
    )
  }

  webpush.setVapidDetails(vapidSubject, vapidPublicKey, vapidPrivateKey)
  const admin = createClient(supabaseUrl, serviceRoleKey)

  const now = new Date()
  const nowIso = now.toISOString()
  const staleCutoffIso = new Date(now.getTime() - STALE_TOLERANCE_MS).toISOString()

  // 1. Expira automaticamente lembretes que perderam o horário (sem disparar atrasado!)
  await admin
    .from('scheduled_reminders')
    .update({ status: 'expired' })
    .eq('status', 'pending')
    .lt('fire_at', staleCutoffIso)

  // 2. Busca lembretes pendentes exatamente dentro da janela válida
  const { data: dueReminders, error } = await admin
    .from('scheduled_reminders')
    .select('*')
    .eq('status', 'pending')
    .lte('fire_at', nowIso)
    .gte('fire_at', staleCutoffIso)
    .gt('activity_start_at', nowIso)
    .limit(100)

  if (error) {
    return Response.json({ ok: false, error: error.message }, { status: 500 })
  }

  let sentCount = 0
  let failedCount = 0

  for (const rem of dueReminders ?? []) {
    // Reserva atômica para evitar envio duplicado em execuções concorrentes
    const { data: claimed } = await admin
      .from('scheduled_reminders')
      .update({ status: 'sent', sent_at: nowIso })
      .eq('id', rem.id)
      .eq('status', 'pending')
      .select('id')
      .maybeSingle()

    if (!claimed) continue

    const { data: subs } = await admin
      .from('push_subscriptions')
      .select('*')
      .eq('user_id', rem.user_id)

    const payload = JSON.stringify({
      title: rem.title,
      body: rem.body,
      tag: rem.reminder_key,
      url: rem.target_url || './',
      fireAtMs: new Date(rem.fire_at).getTime(),
      activityStartMs: new Date(rem.activity_start_at).getTime(),
      isoDate: rem.iso_date,
      blockId: rem.block_id,
    })

    for (const sub of subs ?? []) {
      try {
        await webpush.sendNotification(
          {
            endpoint: sub.endpoint,
            keys: { p256dh: sub.p256dh, auth: sub.auth },
          },
          payload,
          { TTL: 120, urgency: 'high' },
        )
        sentCount++
      } catch (err: unknown) {
        failedCount++
        const statusCode =
          typeof err === 'object' && err !== null && 'statusCode' in err
            ? Number((err as { statusCode?: number }).statusCode)
            : 0
        // Remove assinaturas expiradas/revogadas (404 / 410)
        if (statusCode === 404 || statusCode === 410) {
          await admin.from('push_subscriptions').delete().eq('id', sub.id)
        }
      }
    }
  }

  return Response.json({
    ok: true,
    checked: dueReminders?.length ?? 0,
    sentCount,
    failedCount,
  })
})
