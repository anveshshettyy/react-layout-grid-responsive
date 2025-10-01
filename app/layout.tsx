import '@/app/globals.css'
import 'react-grid-layout/css/styles.css'
import 'react-resizable/css/styles.css'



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