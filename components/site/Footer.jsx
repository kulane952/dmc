// Footer madow: astaanta, bogagga, xiriirka (magaca sharciga ah CARWO DMC iyo cinwaanka) + badhanka WhatsApp ee sabbaynaya
import Link from 'next/link';
import { MapPin, MessageCircle, Phone } from 'lucide-react';
import { COMPANY, LINKS } from '@/lib/site';
import { Container, Logo } from './layout';

const PAGES = [
  { href: '/#adeegyada', label: 'Adeegyada' },
  { href: '/#qiimaha', label: 'Qiimaha' },
  { href: '/#faq', label: "Su'aalaha" },
  { href: '/privacy', label: 'Privacy Policy' },
];

export default function Footer() {
  return (
    <>
      <footer className="mt-22 bg-night pb-7 pt-16 text-[15px] text-white/70">
        <Container>
          <div className="grid grid-cols-1 gap-9 md:grid-cols-[1.4fr_1fr_1.2fr] md:gap-12">
            <div>
              <Logo dark />
              <p className="mt-4.5 max-w-sm">WhatsApp AI ganacsigaaga: jawaabo, dalabyo, ballamo, deyn iyo iib, hal meel.</p>
            </div>
            <div>
              <h4 className="mb-4 text-sm font-bold uppercase tracking-[0.06em] text-white">Bogagga</h4>
              <ul className="grid gap-2.5">
                {PAGES.map((p) => (
                  <li key={p.href}>
                    <Link href={p.href} className="hover:text-white">
                      {p.label}
                    </Link>
                  </li>
                ))}
                <li>
                  <a href={LINKS.login} className="hover:text-white">
                    Dashboard
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="mb-4 text-sm font-bold uppercase tracking-[0.06em] text-white">Xiriir</h4>
              <ul className="grid gap-3">
                <li className="flex gap-2.5">
                  <MapPin className="mt-1 size-[18px] shrink-0 text-emerald-400" />
                  <span>
                    {COMPANY.legal}
                    <br />
                    {COMPANY.address}
                  </span>
                </li>
                <li className="flex gap-2.5">
                  <MessageCircle className="mt-1 size-[18px] shrink-0 text-emerald-400" />
                  <span>
                    Dmc WhatsApp:{' '}
                    <a href={LINKS.official} className="hover:text-white">
                      {COMPANY.official}
                    </a>
                  </span>
                </li>
                <li className="flex gap-2.5">
                  <Phone className="mt-1 size-[18px] shrink-0 text-emerald-400" />
                  <span>
                    Caawimaad:{' '}
                    <a href={LINKS.support} className="hover:text-white">
                      {COMPANY.support}
                    </a>
                  </span>
                </li>
              </ul>
            </div>
          </div>
          <div className="mt-12 flex flex-wrap justify-between gap-2.5 border-t border-white/10 pt-5.5 text-[13.5px] text-white/50">
            <span>© 2026 {COMPANY.legal}. Dhammaan xuquuqda way dhowran yihiin.</span>
            <Link href="/privacy" className="hover:text-white">
              Privacy Policy
            </Link>
          </div>
        </Container>
      </footer>

      <a
        href={LINKS.support}
        aria-label="WhatsApp nagu soo qor"
        className="fixed bottom-4.5 right-4.5 z-50 grid size-14 place-items-center rounded-full bg-ink text-white shadow-[0_10px_30px_-8px_rgb(0_0_0/0.45)] transition-transform hover:scale-105"
      >
        <MessageCircle className="size-6" />
      </a>
    </>
  );
}
