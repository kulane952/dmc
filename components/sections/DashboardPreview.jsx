// Dashboard-ka: liiska dalabyada maanta + kaarka "Maanta" (sida checkout-ka)
import { ArrowRight, Check, Package, Truck, UtensilsCrossed } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Container, SectionHead, StatusPill } from '@/components/site/layout';
import { LINKS } from '@/lib/site';

const ORDERS = [
  {
    icon: Package,
    id: 'DA-0040',
    name: 'Axmed Cali',
    items: '2 × Bariis 25kg · Hodan, Taleex',
    total: '$51.00',
    tone: 'blue',
    status: 'Cusub',
    action: 'Xaqiiji',
  },
  {
    icon: UtensilsCrossed,
    id: 'DA-0039',
    name: 'Hodan Jaamac',
    items: 'Saliid 3L, Baasto × 4 · Wadajir',
    total: '$12.50',
    tone: 'amber',
    status: 'Diyaarin',
    action: 'Diyaar',
  },
  {
    icon: Truck,
    id: 'DA-0038',
    name: 'Maxamed Nuur',
    items: 'Sonkor 50kg · Waaberi',
    total: '$49.00',
    tone: 'violet',
    status: 'Jidka',
    action: 'Keenay',
  },
];

const TODAY = [
  ['Dalabyada', '12'],
  ['Iibka', '$486.00'],
  ['Deynta cusub', '$37.00'],
  ['Wada-hadallada AI', '61'],
];

export default function DashboardPreview() {
  return (
    <section className="py-10">
      <Container>
        <SectionHead kicker="Dashboard" title="Hal dashboard, wax walba">
          Dalab → Xaqiiji → Diyaari → Keen → Iib. Telefoonka iyo kombiyuutarka labadaba way ka shaqeeyaan.
        </SectionHead>
        <div className="mx-auto grid max-w-[980px] grid-cols-1 gap-5 md:grid-cols-[minmax(0,1.55fr)_minmax(0,1fr)] md:gap-6">
          <Card className="gap-0 overflow-hidden rounded-[20px] py-0 shadow-none">
            <div className="flex items-center justify-between gap-3 border-b px-5.5 py-4.5">
              <b className="text-[15px] text-ink">Dalabyada maanta</b>
              <small className="text-[12.5px] text-muted-foreground/80">3 dalab · ficil ayay u baahan yihiin</small>
            </div>
            {ORDERS.map((o) => (
              <div key={o.id} className="flex items-center gap-3.5 border-b px-5.5 py-4 last:border-0">
                <span className="grid size-13 shrink-0 place-items-center rounded-xl bg-surface text-ink/70">
                  <o.icon className="size-5" strokeWidth={1.75} />
                </span>
                <span className="min-w-0 flex-1">
                  <b className="block truncate text-[15px] font-bold text-emerald-700">
                    #{o.id} · {o.name}
                  </b>
                  <small className="block truncate text-[12.5px] text-muted-foreground">{o.items}</small>
                  <span className="mt-0.5 block text-base font-bold text-ink">{o.total}</span>
                </span>
                <span className="flex flex-col items-end gap-2">
                  <StatusPill tone={o.tone}>{o.status}</StatusPill>
                  <span className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full bg-surface px-3 py-1.5 text-xs font-semibold text-ink">
                    <Check className="size-3.5" />
                    {o.action}
                  </span>
                </span>
              </div>
            ))}
          </Card>

          <Card className="gap-0 rounded-[20px] p-6 shadow-none">
            <h3 className="mb-4.5 text-center text-lg font-bold">Maanta</h3>
            {TODAY.map(([label, value]) => (
              <div key={label} className="flex justify-between py-2.5 text-[14.5px] text-ink/70">
                <span>{label}</span>
                <b className="font-semibold text-ink">{value}</b>
              </div>
            ))}
            <div className="mt-1.5 flex justify-between border-t pt-3 text-[15px] font-semibold text-ink">
              <span>AI bishan</span>
              <span>640 / 1,000</span>
            </div>
            <div className="mt-2 h-2 overflow-hidden rounded-full bg-surface">
              <div className="h-full w-[64%] rounded-full bg-emerald-500" />
            </div>
            <Button asChild className="mt-5 h-12 w-full rounded-full text-[15px] font-semibold">
              <a href={LINKS.login}>
                Gal dashboard-ka <ArrowRight className="size-[18px]" />
              </a>
            </Button>
          </Card>
        </div>
      </Container>
    </section>
  );
}
