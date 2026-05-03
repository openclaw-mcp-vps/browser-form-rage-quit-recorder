import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'RageQuit Recorder — Capture Checkout Form Frustration',
  description: 'Automatically record screen sessions when users rage-quit your checkout forms. Identify UX friction and boost conversions.'
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="7d37833a-9892-46e1-aa9a-72d3531621e8"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  )
}
