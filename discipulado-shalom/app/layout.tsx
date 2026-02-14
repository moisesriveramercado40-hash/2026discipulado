import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { cn } from '@/lib/utils';
import { AppProvider } from '@/lib/store';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
    title: 'Discipulado Shalom',
    description: 'Sistema de Gestión de Grupos Pequeños',
};

export default function RootLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <html lang="es">
            <body className={cn(inter.className, "min-h-screen bg-shalom-50 antialiased")}>
                <AppProvider>
                    {children}
                </AppProvider>
            </body>
        </html>
    );
}
