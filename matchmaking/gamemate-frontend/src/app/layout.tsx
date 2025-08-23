// src/app/layout.tsx

import './globals.css';
import { Inter } from 'next/font/google';
import Header from '../components/Header'; 

const inter = Inter({ subsets: ['latin'] });

export const metadata = {
    title: 'GameMate',
    description: 'Find a friend to play games with',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
    return (
        <html lang="en">
            <body className="bg-gray-900 text-white">
              <Header /> 
              {children}
            </body>
        </html>
    );
}