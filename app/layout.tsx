import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'SecureCheck - Security & Compliance Review Platform',
  description: 'Comprehensive security and compliance review platform for systematic assessments across SOC2, ISO 27001, GDPR, and HIPAA frameworks',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body suppressHydrationWarning>{children}</body>
    </html>
  )
}
