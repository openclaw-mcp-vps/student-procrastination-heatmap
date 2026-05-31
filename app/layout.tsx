import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'ProcrastiMap – Visual Homework Heatmap for Students',
  description: 'Track assignment completion patterns and deadlines to visualize procrastination trends and find your optimal study times.'
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="1b73ac01-1733-4757-86d1-e0a96eab4562"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  )
}
