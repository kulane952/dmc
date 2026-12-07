// Ganacsiyada: kaarar cawl ah oo mini-UI ku jiro (dalab, ballamo, deyn)
import { Container, SectionHead, StatusPill } from '@/components/site/layout';
import { cn } from '@/lib/utils';

const SHADOW = 'shadow-[0_1px_2px_rgb(15_23_20/0.05),0_8px_24px_-12px_rgb(15_23_20/0.12)]';

function Row({ label, value, total }) {
  return (
    <div className={cn('flex justify-between gap-2.5 py-1.5 text-ink/70', total && 'mt-1.5 border-t pt-2.5 text-[15px]')}>
      {total ? <b className="font-semibold text-ink">{label}</b> : <span>{label}</span>}
      <b className="font-semibold text-ink">{value}</b>
    </div>
  );
}

function Item({ lead, title, sub, end, dim }) {
  return (
    <div className={cn('flex items-center gap-3 rounded-[14px] bg-white px-3.5 py-3 text-[13px]', SHADOW, dim && 'opacity-55')}>
      {lead}
      <span className="min-w-0 flex-1">
        <b className="block font-semibold text-ink">{title}</b>
        <small className="block truncate text-[11.5px] text-muted-foreground/80">{sub}</small>
      </span>
      {end}
    </div>
  );
}

const Time = ({ children }) => (
  <span className="grid size-[46px] shrink-0 place-items-center rounded-xl bg-emerald-50 text-center text-[11px] font-bold leading-[1.15] text-emerald-700">
    {children}
  </span>
);
const Initials = ({ children, className }) => (
  <span className={cn('grid size-[34px] shrink-0 place-items-center rounded-full text-xs font-bold', className)}>{children}</span>
);
const Amount = ({ children }) => <span className="font-bold text-ink">{children}</span>;

const CASES = [
  {
    title: 'Dukaamada iyo maqaayadaha',
    text: 'Menu ama alaab leh kayd. AI-du dalabka ayay qaadataa, adiguna xaaladda ayaad ka beddeshaa dashboard-ka.',
    mock: (
      <div className={cn('w-full max-w-[270px] rounded-2xl bg-white p-4 text-[13px]', SHADOW)}>
        <div className="mb-2 flex items-center justify-between gap-2 font-bold text-ink">
          <span>Dalab #DA-0040</span>
          <StatusPill tone="green">Diyaar</StatusPill>
        </div>
        <Row label="2 × Bariis 25kg" value="$50.00" />
        <Row label="Keenis · Hodan" value="$1.00" />
        <Row label="Wadarta" value="$51.00" total />
      </div>
    ),
  },
  {
    title: 'Hotel-lada iyo adeegyada',
    text: 'Qolal, ballamo iyo adeegyo. Macaamiishu waqti ayay qabsadaan, adiguna xaqiiji ama dib u dhig.',
    mock: (
      <div className="flex w-full max-w-[270px] flex-col gap-2.5">
        <Item
          lead={
            <Time>
              2:00
              <br />
              PM
            </Time>
          }
          title="Qol Deluxe"
          sub="Faadumo Xasan · 2 habeen"
          end={<StatusPill tone="green">OK</StatusPill>}
        />
        <Item
          lead={
            <Time>
              4:30
              <br />
              PM
            </Time>
          }
          title="Timo jarid"
          sub="Maxamed Nuur"
          end={<StatusPill tone="amber">Cusub</StatusPill>}
        />
        <Item
          lead={
            <Time>
              6:00
              <br />
              PM
            </Time>
          }
          title="Massage"
          sub="Sahra Muuse"
          end={<StatusPill tone="violet">Sug</StatusPill>}
          dim
        />
      </div>
    ),
  },
  {
    title: 'Deynta macaamiisha',
    text: 'Buug ma jiro. Cidda deynta leh, inta ay tahay iyo goorta ay bixiyeen, mar walba waa diyaar.',
    mock: (
      <div className="flex w-full max-w-[270px] flex-col gap-2.5">
        <Item
          lead={<Initials className="bg-rose-100 text-rose-700">AC</Initials>}
          title="Axmed Cali"
          sub="Sonkor, bariis"
          end={<Amount>$37.00</Amount>}
        />
        <Item
          lead={<Initials className="bg-emerald-100 text-emerald-700">HJ</Initials>}
          title="Hodan Jaamac"
          sub="Saliid 3L"
          end={<Amount>$52.50</Amount>}
        />
        <Item
          lead={<Initials className="bg-sky-100 text-sky-700">FX</Initials>}
          title="Faadumo Xasan"
          sub="Wuu bixiyay"
          end={<Amount>$0.00</Amount>}
          dim
        />
      </div>
    ),
  },
];

export default function UseCases() {
  return (
    <section id="ganacsiyada" className="py-22">
      <Container>
        <SectionHead kicker="Ganacsiyada" title="Ku habboon ganacsi kasta">
          Dukaan, maqaayad, hotel ama adeeg: Dmc wuxuu muujiyaa oo keliya waxa ganacsigaagu u baahan yahay.
        </SectionHead>
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          {CASES.map((c) => (
            <article key={c.title} className="flex flex-col rounded-[20px] bg-surface p-7">
              <div className="mb-6.5 grid min-h-[210px] place-items-center">{c.mock}</div>
              <h3 className="text-[21px] font-semibold">{c.title}</h3>
              <p className="mt-2.5 text-[15.5px] text-ink/70">{c.text}</p>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
