import type { Metadata } from 'next'
import { Inter, Raleway } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })
const raleway = Raleway({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Burial Savings - Final Expense Insurance Plans',
  description: 'Burial Savings offers thoughtfully designed burial insurance savings plans and funeral expense planning tools to help individuals and families secure affordable burial coverage and reliable end-of-life financial planning.',
  keywords: 'burial insurance, final expense insurance, funeral planning, life insurance, burial savings',
  authors: [{ name: 'Burial Savings' }],
  viewport: 'width=device-width, initial-scale=1',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={`${inter.className} antialiased`}>
        {children}
      </body>
    </html>
  )
}
