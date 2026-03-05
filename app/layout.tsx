import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import '@/app/globals.css' // Assuming globals.css is in app/
import Sidebar from '@/components/Sidebar'
import Topbar from '@/components/Topbar'
import { ThemeProvider } from '@/context/ThemeContext'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
    title: 'Reviera Travels Admin Panel',
    description: 'Admin Dashboard for Reviera Travels',
}

import LayoutClient from '@/components/LayoutClient'

export default function RootLayout({
    children,
}: {
    children: React.ReactNode
}) {
    return (
        <html lang="en" suppressHydrationWarning>
            <body className={`${inter.className} min-h-screen font-sans antialiased text-[#111827] bg-[#f9fafb] dark:bg-black dark:text-white transition-colors duration-200`}>
                <ThemeProvider>
                    <LayoutClient>{children}</LayoutClient>
                </ThemeProvider>
            </body>
        </html>
    )
}
