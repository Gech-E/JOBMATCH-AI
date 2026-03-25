import './globals.css';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import ChatBot from '@/components/ChatBot';
import { ToastProvider } from '@/components/Toast';

export const metadata = {
  title: 'JobMatch AI — Find Jobs That Fit You, Powered by AI',
  description: 'AI-powered job matching platform that connects job seekers with relevant opportunities using intelligent matching algorithms. Smart matching, skill gap analysis, and resume insights.',
  keywords: 'AI jobs, job matching, career, resume, skill gap, machine learning',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <ToastProvider>
          <Navbar />
          <main style={{ paddingTop: 'var(--navbar-height)' }}>
            {children}
          </main>
          <ChatBot />
        </ToastProvider>
      </body>
    </html>
  );
}
