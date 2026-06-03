import type { Metadata } from 'next';
import '@/styles/globals.css';

export const metadata: Metadata = {
    title: 'WAP Management System - AI-Powered Wireless Access Point Control',
    description: 'Enterprise-grade intelligent wireless network management platform with AI optimization, real-time monitoring, and predictive analytics',
    keywords: 'WAP, WiFi management, access point, network management, AI, machine learning',
    openGraph: {
        title: 'WAP Management System',
        description: 'AI-Powered Wireless Access Point Management System',
        url: 'https://wap-system.example.com',
    },
};

export default function RootLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <html lang="en" className="scroll-smooth">
            <head>
                <meta name="viewport" content="width=device-width, initial-scale=1" />
                <meta name="theme-color" content="#0066CC" />
                <link rel="icon" href="/favicon.ico" />
            </head>
            <body className="antialiased">
                {children}
            </body>
        </html>
    );
}
