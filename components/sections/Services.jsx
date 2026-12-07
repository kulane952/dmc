import { BookOpen, Bot, CalendarDays, ChartColumn, Megaphone, ShoppingCart } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { Container, IconTile, SectionHead } from '@/components/site/layout';

const SERVICES = [
  {
    icon: Bot,
    color: 'emerald',
    title: 'AI Sales Agent',
    text: 'Wuxuu macaamiisha uga jawaabaa Af-Soomaali. Qiimaha wuxuu ka akhriyaa catalog-gaaga, dalabkana wuu qaataa adigoon jawaabin.',
  },
  {
    icon: ShoppingCart,
    color: 'sky',
    title: 'Dalabyada',
    text: 'Dalab kasta wuxuu yimaadaa isagoo leh alaabta, cinwaanka iyo wadarta. Xaqiiji, diyaari, keen, macmiilkana WhatsApp ayaa lagu ogeysiiyaa.',
  },
  {
    icon: CalendarDays,
    color: 'violet',
    title: 'Ballamaha',
    text: 'Hotel, saloon ama adeeg kasta: macaamiishu waqti ayay WhatsApp ka qabsadaan, adiguna hal riix ku xaqiiji.',
  },
  {
    icon: BookOpen,
    color: 'amber',
    title: 'Deynta',
    text: 'Deynta macmiil kasta iyo bixintiisa hal fariin ku qor. Cidda lagu leeyahay iyo inta ay tahay mar walba waad ogaanaysaa.',
  },
  {
    icon: ChartColumn,
    color: 'rose',
    title: 'Iibka iyo warbixinnada',
    text: "Iibka maanta, toddobaadka iyo bisha, iyo alaabta ugu badan ee la iibiyo. Go'aan ku gaar xog dhab ah.",
  },
  {
    icon: Megaphone,
    color: 'teal',
    title: 'Broadcast',
    text: 'Fariin u dir macaamiishii oggolaaday: alaab cusub, qiimo dhimis ama ogeysiis. Si tartiib ah oo ammaan ah ayaa loo diraa.',
  },
];

export default function Services() {
  return (
    <section id="adeegyada" className="py-22">
      <Container>
        <SectionHead kicker="Adeegyada" title="Wax walba oo ganacsigaagu u baahan yahay, hal meel">
          Dmc wuxuu isku xiraa WhatsApp-kaaga, catalog-gaaga iyo diiwaannadaada, si aadan wax uga lumin.
        </SectionHead>
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          {SERVICES.map((s) => (
            <Card
              key={s.title}
              className="gap-0 rounded-[20px] p-7.5 shadow-none transition duration-200 hover:-translate-y-0.5 hover:border-ink/15 hover:shadow-[0_8px_24px_-12px_rgb(15_23_20/0.18)]"
            >
              <IconTile icon={s.icon} color={s.color} />
              <h3 className="mt-6.5 text-lg font-bold">{s.title}</h3>
              <p className="mt-2.5 text-[15px] text-muted-foreground">{s.text}</p>
            </Card>
          ))}
        </div>
      </Container>
    </section>
  );
}
