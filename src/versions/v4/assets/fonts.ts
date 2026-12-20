import { Poppins, Chakra_Petch, JetBrains_Mono } from 'next/font/google'


export const poppins = Poppins({
  subsets: ['latin'],
  variable: '--font-poppins',
  display: 'swap',
  style: ['italic', 'normal'],
  weight: ['100', '200', '300', '400', '500', '700', '800', '900'],
})

export const display = Chakra_Petch({
  subsets: ['latin'],
  variable: '--font-display',
  display: 'swap',
  style: ['normal'],
  weight: ['400', '500', '600', '700'],
})

export const mono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
  display: 'swap',
  weight: ['400', '500', '700'],
})
