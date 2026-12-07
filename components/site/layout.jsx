// Qaybaha la wadaago: Container, cinwaanka qaybta, astaanta (logo), pill xaaladeed iyo icon midab leh
import Link from 'next/link';
import { MessageCircle } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';

export function Container({ className, ...props }) {
  return <div className={cn('mx-auto w-full max-w-6xl px-4 sm:px-6', className)} {...props} />;
}

export function Kicker({ children }) {
  return <span className="mb-3.5 inline-block text-[13px] font-bold uppercase tracking-[0.08em] text-primary">{children}</span>;
}

export function SectionHead({ kicker, title, children }) {
  return (
    <div className="mx-auto mb-12 max-w-2xl text-center">
      {kicker && <Kicker>{kicker}</Kicker>}
      <h2 className="text-[clamp(28px,4.4vw,46px)] font-bold leading-[1.1]">{title}</h2>
      {children && <p className="mt-3.5 text-[17px] text-muted-foreground">{children}</p>}
    </div>
  );
}

export function Logo({ dark = false }) {
  return (
    <Link href="/" className="flex shrink-0 items-center gap-2.5" aria-label="Dmc, bogga hore">
      <span className="grid size-10 place-items-center rounded-xl bg-linear-to-br from-emerald-500 to-emerald-700 text-white shadow-[inset_0_-2px_0_rgb(0_0_0/0.12)]">
        <MessageCircle className="size-[22px]" strokeWidth={2} />
      </span>
      <span className="leading-none">
        <b className={cn('block text-[21px] font-bold tracking-tight', dark ? 'text-white' : 'text-ink')}>Dmc</b>
        <small className={cn('mt-1 block text-[11px] font-medium', dark ? 'text-white/55' : 'text-muted-foreground')}>by CARWO DMC</small>
      </span>
    </Link>
  );
}

const TONES = {
  green: 'bg-emerald-50 text-emerald-700',
  amber: 'bg-amber-50 text-amber-700',
  blue: 'bg-blue-50 text-blue-700',
  violet: 'bg-violet-50 text-violet-700',
};

export function StatusPill({ tone = 'green', children }) {
  return (
    <Badge className={cn('gap-1.5 rounded-full border-0 px-2.5 py-0.5 text-[11.5px] font-semibold', TONES[tone])}>
      <span className="size-1.5 rounded-full bg-current" />
      {children}
    </Badge>
  );
}

export const TILE = {
  emerald: 'bg-emerald-500',
  sky: 'bg-sky-400',
  violet: 'bg-violet-500',
  amber: 'bg-amber-500',
  rose: 'bg-rose-400',
  teal: 'bg-teal-500',
};

export function IconTile({ icon: Icon, color = 'emerald', className }) {
  return (
    <span className={cn('grid size-14 shrink-0 place-items-center rounded-[14px] text-white', TILE[color], className)}>
      <Icon className="size-[26px]" strokeWidth={1.75} />
    </span>
  );
}
