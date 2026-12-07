'use client';
// Menu-ga sare: logo, link-yada, Gal / Bilow bilaash; telefoonka: Sheet dhinaca midig ka furma
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { Menu } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Sheet, SheetClose, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet';
import { LINKS, NAV } from '@/lib/site';
import { cn } from '@/lib/utils';
import { Logo } from './layout';

export default function Header() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={cn('sticky top-0 z-40 border-b bg-white/85 backdrop-blur-md transition-colors', scrolled ? 'border-border' : 'border-transparent')}
    >
      <div className="mx-auto flex h-[72px] w-full max-w-6xl items-center gap-6 px-4 sm:px-6">
        <Logo />
        <nav aria-label="Menu" className="mx-auto hidden items-center gap-0.5 xl:flex">
          {/* Privacy: footer-ka iyo menu-ga telefoonka ayuu ku jiraa */}
          {NAV.filter((item) => item.href !== '/privacy').map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="whitespace-nowrap rounded-full px-3 py-2 text-[14.5px] font-medium text-ink/75 transition-colors hover:bg-surface hover:text-ink"
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="ml-auto flex items-center gap-2 xl:ml-0">
          <Button asChild variant="outline" className="hidden h-10 rounded-full border-ink/80 px-5 sm:inline-flex">
            <a href={LINKS.login}>Gal</a>
          </Button>
          <Button asChild className="h-10 rounded-full px-5">
            <a href={LINKS.signup}>Bilow bilaash</a>
          </Button>
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="outline" size="icon" className="size-10 rounded-xl xl:hidden" aria-label="Fur menu-ga">
                <Menu className="size-5" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[85vw] max-w-sm gap-0">
              <SheetHeader className="border-b">
                <SheetTitle>Menu</SheetTitle>
                <SheetDescription className="sr-only">Bogagga website-ka Dmc</SheetDescription>
              </SheetHeader>
              <nav aria-label="Menu" className="flex flex-col px-4">
                {NAV.map((item) => (
                  <SheetClose asChild key={item.href}>
                    <Link href={item.href} className="border-b py-3.5 font-medium text-ink">
                      {item.label === 'Privacy' ? 'Privacy Policy' : item.label}
                    </Link>
                  </SheetClose>
                ))}
              </nav>
              <div className="mt-auto grid gap-2 p-4">
                <Button asChild variant="outline" className="h-11 rounded-full">
                  <a href={LINKS.login}>Gal dashboard-ka</a>
                </Button>
                <Button asChild className="h-11 rounded-full">
                  <a href={LINKS.signup}>Bilow 30 maalmood bilaash</a>
                </Button>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
