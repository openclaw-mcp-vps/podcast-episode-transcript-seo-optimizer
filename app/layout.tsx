import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'PodcastSEO — Optimize Podcast Transcripts for Search',
  description: 'Analyze podcast transcripts, get AI-powered SEO suggestions, and auto-generate optimized show notes and timestamps for better discoverability.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="4b384cd0-c0c9-4608-ae45-28c227fc65d3"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  )
}
