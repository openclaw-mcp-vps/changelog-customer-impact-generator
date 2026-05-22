import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'ChangelogAI — Customer-Facing Changelogs from Git Commits',
  description: 'Transform technical git commits and PRs into clear, customer-friendly changelog entries automatically. Built for B2B SaaS teams.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="69600a46-3f12-471c-8a4c-731a94a24522"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">
        {children}
      </body>
    </html>
  )
}
