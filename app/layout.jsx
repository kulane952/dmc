import { IBM_Plex_Sans } from 'next/font/google';
import './globals.css';

// IBM Plex Sans: "I" weyn waa ka duwan yahay "l" yar (AI, Iibka)
const plex = IBM_Plex_Sans({ subsets: ['latin'], weight: ['400', '500', '600', '700'], variable: '--font-plex', display: 'swap' });

export const metadata = {
  title: 'Dmc — WhatsApp AI ganacsigaaga | CARWO DMC',
  description:
    'Dmc waa WhatsApp AI ka jawaaba macaamiishaada, qaata dalabyada iyo ballamaha, kuuna diiwaangeliya deynta iyo iibka. Dmc is a WhatsApp AI assistant for businesses in Somalia, a service of CARWO DMC.',
};

export const viewport = { themeColor: '#059669' };

export default function RootLayout({ children }) {
  return (
    <html lang="so" className={plex.variable}>
      <body className="font-sans">{children}</body>
    </html>
  );
}
