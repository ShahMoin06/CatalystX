import './globals.css';

export const metadata = {
  title: 'CatalystX - Learn • Build • Lead',
  description: 'Four Minds. One Mission. Creating impact, innovation, and opportunities for young people — in tech and beyond.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" style={{ scrollBehavior: 'smooth' }}>
      <body>
        {children}
      </body>
    </html>
  );
}
