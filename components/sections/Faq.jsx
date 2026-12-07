import Link from 'next/link';
import { MessageCircle } from 'lucide-react';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Button } from '@/components/ui/button';
import { Container, Kicker } from '@/components/site/layout';
import { LINKS } from '@/lib/site';

const FAQ = [
  {
    q: 'Ma u baahanahay app cusub ama telefoon kale?',
    a: 'Maya. Dmc wuxuu ku shaqeeyaa WhatsApp-kaaga hadda jira. Waxaad ku xiraysaa Linked devices, sida WhatsApp Web, lambarkaaguna sidiisii ayuu ahaanayaa.',
  },
  {
    q: 'Bot-ku ma u jawaabayaa saaxiibadayda iyo qoyskayga?',
    a: 'Bot-ku wuxuu ka jawaabaa fariimaha macaamiisha ee ku saabsan alaabta, qiimaha iyo dalabyada. Marka aad adigu qof gacanta ugu jawaabto, bot-ku sheekadaas 12 saac ayuu ka aamusaa.',
  },
  {
    q: 'AI-du qiimaha ma iska beddeli kartaa?',
    a: 'Maya. Qiimaha iyo wadarta waxaa xisaabiya nidaamka, waxaana laga qaataa catalog-gaaga oo keliya. AI-du marna qiimo iskama sameyso.',
  },
  {
    q: 'Sidee lacagta loo bixiyaa?',
    a: 'EVC Plus. Rukhsaddu waa bil kasta. Dashboard-ka bogga Rukhsadda ayaad ka aragtaa maalmaha kuu harsan iyo lacag bixintaadii hore.',
  },
  {
    q: 'Shaqaalahayga ma isticmaali karaan?',
    a: 'Haa. Dashboard-ka waxaad ku casuumi kartaa shaqaale leh doorar kala duwan: Manager, Sales Staff iyo Support Staff. Door kasta wuxuu arkaa oo keliya bogagga loo oggol yahay.',
  },
  {
    q: 'Xogtaydu ma ammaan baa?',
    a: (
      <>
        Ganacsi kasta xogtiisa oo keliya ayuu arkaa, xogtana lama iibiyo. Wixii faahfaahin ah, akhri{' '}
        <Link href="/privacy" className="font-semibold text-emerald-700 hover:underline">
          Privacy Policy
        </Link>
        -ga.
      </>
    ),
  },
];

export default function Faq() {
  return (
    <section id="faq" className="py-22">
      <Container className="grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.4fr)] lg:gap-16">
        <div>
          <Kicker>Su'aalaha</Kicker>
          <h2 className="text-[clamp(30px,4.4vw,46px)] font-bold leading-[1.1]">Su'aalaha inta badan la is weydiiyo</h2>
          <p className="mt-3.5 text-muted-foreground">Jawaab ma u heli weyday su'aashaada? WhatsApp nagu soo qor.</p>
          <Button
            asChild
            variant="outline"
            className="mt-6 h-12 rounded-full border-[1.5px] border-ink px-6 text-[15px] font-semibold hover:bg-ink hover:text-white"
          >
            <a href={LINKS.support}>
              <MessageCircle className="size-[18px]" />
              Nala soo xiriir
            </a>
          </Button>
        </div>
        <Accordion type="single" collapsible>
          {FAQ.map((f, n) => (
            <AccordionItem key={f.q} value={`q${n}`}>
              <AccordionTrigger className="py-5 text-[17px] font-semibold text-ink hover:no-underline">{f.q}</AccordionTrigger>
              <AccordionContent className="pr-9 text-[15.5px] leading-relaxed text-muted-foreground">{f.a}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </Container>
    </section>
  );
}
