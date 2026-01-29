import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Design Architect MCP Server',
  description: 'Transform junior developers into seniors with top-notch interface design',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}

