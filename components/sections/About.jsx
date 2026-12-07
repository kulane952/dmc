// Annaga: magaca sharciga ah CARWO DMC (Meta business verification) + hadafka, aragtida, qiyamka
import { ArrowRight, Eye, Heart, Target } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Container, IconTile, Kicker } from '@/components/site/layout';
import { LINKS } from '@/lib/site';

const FACTS = [
  {
    icon: Target,
    color: 'emerald',
    title: 'Hadafkayaga',
    text: 'In ganacsi kasta oo Soomaaliyeed uu helo shaqaale AI ah oo jaban, fudud oo Af-Soomaali ku hadla.',
  },
  {
    icon: Eye,
    color: 'sky',
    title: 'Aragtideena',
    text: 'In Dmc noqdo meesha ugu horreysa ee ganacsiyadu ka maamulaan macaamiishooda iyo iibkooda.',
  },
  { icon: Heart, color: 'violet', title: 'Qiyamkeena', text: 'Daacadnimo, ammaanka xogta iyo fududeyn. Ganacsi kasta xogtiisa isaga ayaa iska leh.' },
];

export function About() {
  return (
    <section id="annaga" className="py-10">
      <Container className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-18">
        <div>
          <Kicker>Annaga</Kicker>
          <h2 className="text-[clamp(30px,4.4vw,46px)] font-bold leading-[1.1]">Ku saabsan CARWO DMC</h2>
          <p className="mt-4 text-[16.5px] text-ink/70">
            Dmc waa adeeg ay bixiso <b className="text-ink">CARWO DMC</b>, ganacsi ka diiwaangashan Muqdisho, Soomaaliya. Waxaan ganacsiyada yaryar
            iyo kuwa dhexe u fududeynaynaa iibka, dalabyada iyo deynta, anagoo adeegsanayna WhatsApp-ka ay horey u haysteen.
          </p>
          <p className="mt-4 text-[15px] text-muted-foreground">
            Dmc is a service of CARWO DMC, a registered business in Mogadishu, Somalia. We help small and medium businesses answer customers, take
            orders and bookings, and keep track of sales and customer debts on WhatsApp.
          </p>
        </div>
        <div className="grid gap-3">
          {FACTS.map((f) => (
            <div key={f.title} className="flex gap-4 rounded-[20px] bg-surface p-5.5">
              <IconTile icon={f.icon} color={f.color} className="size-[46px] rounded-xl [&_svg]:size-[22px]" />
              <div>
                <h3 className="text-[17px] font-bold">{f.title}</h3>
                <p className="mt-1 text-[15px] text-muted-foreground">{f.text}</p>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}

export function CtaBand() {
  return (
    <section className="py-10">
      <Container>
        <div className="bg-cta flex flex-col items-start gap-6 rounded-[28px] px-7 py-11 text-white md:flex-row md:items-center md:justify-between md:px-16 md:py-14">
          <div>
            <h2 className="text-[clamp(28px,3.8vw,40px)] font-bold leading-[1.1] text-white">Bilow maanta, 30 maalmood bilaash</h2>
            <p className="mt-2.5 text-white/80">Kaarka bangiga looma baahna. 10 daqiiqo ayaad ku diyaarinaysaa.</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Button asChild className="h-12 rounded-full bg-white px-6 text-[15px] font-semibold text-ink hover:bg-emerald-50">
              <a href={LINKS.signup}>
                Samee akoon <ArrowRight className="size-[18px]" />
              </a>
            </Button>
            <Button
              asChild
              variant="outline"
              className="h-12 rounded-full border-[1.5px] border-white/55 bg-transparent px-6 text-[15px] font-semibold text-white hover:bg-white/12 hover:text-white"
            >
              <a href={LINKS.support}>WhatsApp nagu soo qor</a>
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}
