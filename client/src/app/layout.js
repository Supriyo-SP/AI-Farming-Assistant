import { LanguageProvider } from '../context/LanguageContext';
import './globals.css';

export const metadata = {
  title: 'AI Farming Assistant',
  description: 'AI-Powered Agriculture Web Application for Crop Disease Detection and Weather Analysis',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=1" />
      </head>
      <body>
        <LanguageProvider>
          {children}
        </LanguageProvider>
      </body>
    </html>
  );
}
