import * as React from 'react'
import { render } from '@react-email/components'
import { createClient } from '@supabase/supabase-js'
import { createFileRoute } from '@tanstack/react-router'
import { z } from 'zod'
import { TEMPLATES } from '@/lib/email-templates/registry'

const SITE_NAME = 'naxlo-cloud-connect'
const SENDER_DOMAIN = 'notify.naxlo.ca'
const FROM_DOMAIN = 'notify.naxlo.ca'

const ContactSchema = z.object({
  name: z.string().min(1).max(200),
  email: z.string().email().max(320),
  company: z.string().max(200).optional().or(z.literal('')),
  message: z.string().min(1).max(5000),
  language: z.string().max(10).optional(),
})

function generateToken(): string {
  const bytes = new Uint8Array(32)
  crypto.getRandomValues(bytes)
  return Array.from(bytes).map((b) => b.toString(16).padStart(2, '0')).join('')
}

export const Route = createFileRoute('/api/public/contact-submit')({
  server: {
    handlers: {
      POST: async ({ request }) => {
        const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
        const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY
        if (!supabaseUrl || !serviceKey) {
          return Response.json({ error: 'Server misconfigured' }, { status: 500 })
        }

        let parsed
        try {
          parsed = ContactSchema.parse(await request.json())
        } catch (err) {
          return Response.json({ error: 'Invalid input' }, { status: 400 })
        }

        const supabase = createClient(supabaseUrl, serviceKey)

        // 1. Save submission
        const { data: inserted, error: insertError } = await supabase
          .from('contact_submissions')
          .insert({
            name: parsed.name,
            email: parsed.email,
            company: parsed.company || null,
            message: parsed.message,
            language: parsed.language || null,
          })
          .select('id')
          .single()

        if (insertError) {
          console.error('Failed to save contact submission', insertError)
          return Response.json({ error: 'Failed to save message' }, { status: 500 })
        }

        // 2. Render the notification template
        const tpl = TEMPLATES['contact-notification']
        if (!tpl) {
          console.error('contact-notification template missing')
          return Response.json({ success: true, submissionId: inserted.id })
        }

        const recipient = tpl.to || 'info@naxlo.ca'
        const data = {
          name: parsed.name,
          email: parsed.email,
          company: parsed.company || undefined,
          message: parsed.message,
          language: parsed.language,
        }
        const element = React.createElement(tpl.component, data)
        const html = await render(element)
        const plainText = await render(element, { plainText: true })
        const subject =
          typeof tpl.subject === 'function' ? tpl.subject(data) : tpl.subject

        // 3. Ensure an unsubscribe token exists for the recipient (required by dispatcher)
        const normalized = recipient.toLowerCase()
        const { data: existing } = await supabase
          .from('email_unsubscribe_tokens')
          .select('token, used_at')
          .eq('email', normalized)
          .maybeSingle()

        let unsubscribeToken = existing?.token
        if (!unsubscribeToken) {
          unsubscribeToken = generateToken()
          await supabase
            .from('email_unsubscribe_tokens')
            .upsert(
              { email: normalized, token: unsubscribeToken },
              { onConflict: 'email' }
            )
          const { data: reread } = await supabase
            .from('email_unsubscribe_tokens')
            .select('token')
            .eq('email', normalized)
            .maybeSingle()
          if (reread?.token) unsubscribeToken = reread.token
        }

        // 4. Enqueue
        const messageId = crypto.randomUUID()
        await supabase.from('email_send_log').insert({
          message_id: messageId,
          template_name: 'contact-notification',
          recipient_email: recipient,
          status: 'pending',
        })

        const { error: enqueueError } = await supabase.rpc('enqueue_email', {
          queue_name: 'transactional_emails',
          payload: {
            message_id: messageId,
            to: recipient,
            from: `${SITE_NAME} <noreply@${FROM_DOMAIN}>`,
            sender_domain: SENDER_DOMAIN,
            subject,
            html,
            text: plainText,
            purpose: 'transactional',
            label: 'contact-notification',
            idempotency_key: `contact-${inserted.id}`,
            unsubscribe_token: unsubscribeToken,
            queued_at: new Date().toISOString(),
          },
        })

        if (enqueueError) {
          console.error('Failed to enqueue contact notification', enqueueError)
          await supabase.from('email_send_log').insert({
            message_id: messageId,
            template_name: 'contact-notification',
            recipient_email: recipient,
            status: 'failed',
            error_message: 'Failed to enqueue email',
          })
          // Still return success — message was saved
          return Response.json({ success: true, submissionId: inserted.id, emailQueued: false })
        }

        return Response.json({ success: true, submissionId: inserted.id, emailQueued: true })
      },
    },
  },
})
