import { ArrowRight, Check } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Container } from '@/components/site/layout';
import { LINKS } from '@/lib/site';

const TRUST = ['Lambarkaagii WhatsApp', 'Af-Soomaali', 'EVC Plus', 'App cusub looma baahna'];

export default function Hero() {
  return (
    <section className="bg-hero mx-3 mt-2 overflow-hidden rounded-[28px] py-16 text-center sm:mx-4 sm:py-24">
      <Container>
        <span className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-white py-1.5 pl-2 pr-3.5 text-[13px] font-semibold text-emerald-700">
          <span className="ml-1.5 size-2 rounded-full bg-emerald-500 shadow-[0_0_0_4px_rgb(16_185_129/0.18)]" />
          CARWO DMC · Muqdisho, Soomaaliya
        </span>
        <h1 className="mx-auto mt-5.5 max-w-4xl text-[clamp(34px,6.4vw,62px)] font-bold leading-[1.06] tracking-[-0.035em]">
          Ganacsigaaga ku maamul <span className="text-primary">WhatsApp AI</span>
        </h1>
        <p className="mx-auto mt-5 max-w-2xl text-[clamp(16px,2.2vw,19px)] text-ink/75">
          Dmc wuxuu macaamiishaada uga jawaabaa WhatsApp 24/7, dalabyada iyo ballamaha ayuu qaataa, deynta iyo iibkana wuu kuu diiwaangeliyaa. Wax
          walba hal dashboard ayaad ka maamushaa.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Button asChild size="lg" className="h-12 rounded-full px-6 text-[15px] font-semibold">
            <a href={LINKS.signup}>
              Bilow 30 maalmood bilaash <ArrowRight className="size-[18px]" />
            </a>
          </Button>
          <Button
            asChild
            size="lg"
            variant="outline"
            className="h-12 rounded-full border-[1.5px] border-ink bg-transparent px-6 text-[15px] font-semibold hover:bg-ink hover:text-white"
          >
            <a href="#sida">Sida uu u shaqeeyo</a>
          </Button>
        </div>
        <p className="mt-4.5 text-[13px] text-muted-foreground">
          Dmc is a WhatsApp AI assistant for shops, restaurants, hotels and service businesses in Somalia.
        </p>
        <ul className="mt-10 flex flex-wrap justify-center gap-x-5.5 gap-y-2.5 text-sm font-medium text-ink/75">
          {TRUST.map((t) => (
            <li key={t} className="inline-flex items-center gap-2">
              <Check className="size-[18px] text-primary" strokeWidth={2.25} />
              {t}
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
