import './globals.css'

export const metadata = {
  title: 'EventLoop.dev - JavaScript Event Loop Visualizer',
  description: 'Interactive visualization of JavaScript event loop, call stack, Web APIs, and task queues. Learn async JavaScript through real-time animations.',
  keywords: 'javascript, event loop, async, promises, setTimeout, visualizer, learning',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="antialiased">
        {children}
      </body>
    </html>
  )
}