import type { Metadata } from 'next'
import { Poppins, Playfair_Display } from 'next/font/google'
import './globals.css'

const poppins = Poppins({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-poppins',
})

const playfair = Playfair_Display({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-playfair',
})

export const metadata: Metadata = {
  title: 'Village Food Support — Team Ration Drives for Families in West Bengal',
  description:
    'A volunteer team in West Bengal that pools contributions, buys ration items, and distributes food kits to poor families in rural villages across the state. Not a charity — neighbours helping neighbours.',
  keywords: 'ration distribution, village support, food drive, West Bengal, Kolkata, team contribution, rural families',
  openGraph: {
    title: 'Village Food Support — West Bengal',
    description: 'Together we buy ration and reach families in West Bengal who need it most',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={`${poppins.variable} ${playfair.variable} font-sans antialiased`}>
        <div className="min-h-screen flex flex-col">
          {children}
        </div>
      </body>
    </html>
  )
}
