// Qiimaha: Starter = PRICE_USD (server-ka) iyo PLAN_AI (dashboard/lib/plans.js); Business/Pro qiimahoodu weli lama go'aamin
import { Check } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Container, SectionHead, StatusPill } from '@/components/site/layout';
import { LINKS } from '@/lib/site';
import { cn } from '@/lib/utils';

const PLANS = [
  {
    name: 'Starter',
    price: '$3',
    blurb: 'Ganacsiyada yaryar ee bilaabaya.',
    features: ['1,000 jawaab AI bishii', 'Dalab, ballan, deyn iyo iib', 'Dashboard + Inbox', '30 maalmood bilaash'],
    cta: 'Bilow bilaash',
    href: LINKS.signup,
    featured: true,
  },
  {
    name: 'Business',
    blurb: 'Ganacsiyada fariimaha badan hela.',
    features: ['3,000 jawaab AI bishii', 'Wax walba oo Starter ku jira', 'Shaqaale leh doorar (Manager, Sales, Support)'],
    cta: 'Nala soo xiriir',
    href: LINKS.support,
  },
  {
    name: 'Pro',
    blurb: 'Ganacsiyo waaweyn iyo laamo badan.',
    features: ['10,000 jawaab AI bishii', 'Wax walba oo Business ku jira', 'Taageero gaar ah'],
    cta: 'Nala soo xiriir',
    href: LINKS.support,
  },
];

export default function Pricing() {
  return (
    <section id="qiimaha" className="py-10">
      <Container>
        <SectionHead kicker="Qiimaha" title="Qiimo fudud, 30 maalmood bilaash">
          Lacag bixin ma jirto inta tijaabada bilaashka ah socoto. Kadib bil kasta ayaad bixisaa.
        </SectionHead>
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          {PLANS.map((p) => (
            <Card
              key={p.name}
              className={cn(
                'gap-0 rounded-[20px] p-8 shadow-none',
                p.featured && 'border-2 border-primary shadow-[0_20px_40px_-24px_rgb(5_150_105/0.45)]',
              )}
            >
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-lg font-bold">{p.name}</h3>
                {p.featured && <StatusPill tone="green">Ugu badan</StatusPill>}
              </div>
              <div className="mt-4.5 font-bold leading-none tracking-tight text-ink">
                {p.price ? (
                  <span className="text-[44px]">
                    {p.price} <small className="text-[15px] font-medium tracking-normal text-muted-foreground">/ bishii</small>
                  </span>
                ) : (
                  <span className="text-[30px]">La xiriir</span>
                )}
              </div>
              <p className="mt-3 text-[15px] text-muted-foreground">{p.blurb}</p>
              <ul className="mb-7 mt-6 grid gap-3 border-t pt-6 text-[15px]">
                {p.features.map((f) => (
                  <li key={f} className="flex gap-2.5">
                    <Check className="mt-[3px] size-[18px] shrink-0 text-primary" strokeWidth={2.25} />
                    {f}
                  </li>
                ))}
              </ul>
              <Button
                asChild
                variant={p.featured ? 'default' : 'outline'}
                className={cn(
                  'mt-auto h-12 rounded-full text-[15px] font-semibold',
                  !p.featured && 'border-[1.5px] border-ink hover:bg-ink hover:text-white',
                )}
              >
                <a href={p.href}>{p.cta}</a>
              </Button>
            </Card>
          ))}
        </div>
        <p className="mt-7 text-center text-[14.5px] text-muted-foreground">
          <b className="text-ink">Xirmo AI:</b> haddii bishaas jawaabaha kaa dhammaadaan, +1,000 jawaab waa $1. Lacag bixinta:{' '}
          <b className="text-ink">EVC Plus</b>.
        </p>
      </Container>
    </section>
  );
}
