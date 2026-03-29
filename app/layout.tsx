import type { Metadata } from 'next'
import { Inter, JetBrains_Mono } from 'next/font/google'
import { AnalyticsWrapper } from '@/components/AnalyticsWrapper'
import './globals.css'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
})

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-jetbrains',
})

export const metadata: Metadata = {
  title: 'Agustín Jalil León — Lead Full Stack Developer',
  description:
    'CV de Agustín Jalil León, Lead Full Stack Developer con +3 años de experiencia construyendo aplicaciones escalables en producción. Especializado en Next.js, React, TypeScript, NestJS y Blockchain.',
  keywords: [
    'Agustín Jalil León',
    'Lead Full Stack Developer',
    'Next.js',
    'React',
    'TypeScript',
    'NestJS',
    'Blockchain',
    'Solidity',
    'Argentina',
    'Developer CV',
  ],
  authors: [{ name: 'Agustín Jalil León', url: '' }],
  openGraph: {
    title: 'Agustín Jalil León — Lead Full Stack Developer',
    description:
      'Lead Full Stack Developer especializado en Next.js, NestJS, TypeScript y Blockchain. Más de 3 años construyendo soluciones escalables en el sector público.',
    type: 'profile',
    locale: 'es_AR',
    url: '',
  },
  twitter: {
    card: 'summary',
    title: 'Agustín Jalil León — Lead Full Stack Developer',
    description: 'CV de Agustín Jalil León: Next.js, NestJS, TypeScript, Blockchain, Argentina.',
  },
  robots: { index: true, follow: true },
  generator: 'v0.app',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="es" className={`${inter.variable} ${jetbrainsMono.variable}`}>
      <body className="font-sans antialiased bg-background text-foreground">
        {children}
        <AnalyticsWrapper />
      </body>
    </html>
  )
}
