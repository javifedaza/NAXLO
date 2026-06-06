import {
  Body,
  Container,
  Head,
  Heading,
  Hr,
  Html,
  Preview,
  Section,
  Text,
} from '@react-email/components'
import type { TemplateEntry } from './registry'

const SITE_NAME = 'NAXLO'

interface ContactNotificationProps {
  name?: string
  email?: string
  company?: string
  message?: string
  language?: string
}

const ContactNotificationEmail = ({
  name,
  email,
  company,
  message,
  language,
}: ContactNotificationProps) => (
  <Html lang="en" dir="ltr">
    <Head />
    <Preview>New contact form submission from {name || 'a visitor'}</Preview>
    <Body style={main}>
      <Container style={container}>
        <Heading style={h1}>New contact form submission</Heading>
        <Text style={text}>
          You received a new message via the {SITE_NAME} website contact form.
        </Text>

        <Section style={card}>
          <Text style={label}>Name</Text>
          <Text style={value}>{name || '—'}</Text>

          <Text style={label}>Email</Text>
          <Text style={value}>{email || '—'}</Text>

          {company ? (
            <>
              <Text style={label}>Company</Text>
              <Text style={value}>{company}</Text>
            </>
          ) : null}

          {language ? (
            <>
              <Text style={label}>Language</Text>
              <Text style={value}>{language}</Text>
            </>
          ) : null}

          <Hr style={hr} />

          <Text style={label}>Message</Text>
          <Text style={messageStyle}>{message || '—'}</Text>
        </Section>

        <Text style={footer}>
          Reply directly to {email || 'the sender'} to follow up.
        </Text>
      </Container>
    </Body>
  </Html>
)

export const template = {
  component: ContactNotificationEmail,
  subject: (data: Record<string, any>) =>
    `New contact form submission${data?.name ? ` from ${data.name}` : ''}`,
  displayName: 'Contact form notification',
  to: 'info@naxlo.ca',
  previewData: {
    name: 'Jane Doe',
    email: 'jane@example.com',
    company: 'Acme Inc.',
    message: 'Hi, I would like to learn more about your Microsoft 365 services.',
    language: 'en',
  },
} satisfies TemplateEntry

const main = {
  backgroundColor: '#ffffff',
  fontFamily:
    '-apple-system, BlinkMacSystemFont, "Segoe UI", Arial, sans-serif',
}
const container = { padding: '24px 28px', maxWidth: '560px' }
const h1 = {
  fontSize: '22px',
  fontWeight: 'bold',
  color: '#0a1f44',
  margin: '0 0 16px',
}
const text = {
  fontSize: '14px',
  color: '#445069',
  lineHeight: '1.55',
  margin: '0 0 20px',
}
const card = {
  backgroundColor: '#f7f9fc',
  borderRadius: '8px',
  padding: '18px 20px',
  margin: '0 0 20px',
}
const label = {
  fontSize: '11px',
  textTransform: 'uppercase' as const,
  letterSpacing: '0.5px',
  color: '#8893a8',
  margin: '12px 0 4px',
  fontWeight: 600,
}
const value = {
  fontSize: '14px',
  color: '#0a1f44',
  margin: '0 0 4px',
}
const messageStyle = {
  fontSize: '14px',
  color: '#0a1f44',
  margin: '0',
  whiteSpace: 'pre-wrap' as const,
  lineHeight: '1.55',
}
const hr = {
  borderColor: '#e2e7ef',
  margin: '16px 0',
}
const footer = {
  fontSize: '12px',
  color: '#8893a8',
  margin: '24px 0 0',
}
