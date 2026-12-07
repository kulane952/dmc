// Banner madow + telefoon: tusaale sheeko macmiil iyo AI-da (HTML, sawir ma aha)
import { Clock, MapPin, MessageCircle, Wallet } from 'lucide-react';
import { Container } from '@/components/site/layout';
import { cn } from '@/lib/utils';

const CHIPS = [
  { icon: Clock, label: '24/7' },
  { icon: MessageCircle, label: 'Af-Soomaali' },
  { icon: Wallet, label: 'EVC Plus' },
  { icon: MapPin, label: 'Location' },
];

function Msg({ out, time, children }) {
  return (
    <div
      className={cn(
        'max-w-[82%] rounded-[10px] px-2.5 pb-1.5 pt-[7px] text-[13px] leading-[1.45] text-[#111b21] shadow-[0_1px_0.5px_rgb(0_0_0/0.13)]',
        out ? 'self-end rounded-tr-[2px] bg-[#d9fdd3]' : 'self-start rounded-tl-[2px] bg-white',
      )}
    >
      {children}
      <time className="mt-0.5 block text-right text-[10px] text-[#667781]">{time}</time>
    </div>
  );
}

export default function ChatBanner() {
  return (
    <section className="py-10">
      <Container>
        <div className="bg-night-glow grid grid-cols-1 items-center gap-10 overflow-hidden rounded-[28px] px-6 pt-12 text-white lg:grid-cols-[1.05fr_1fr] lg:px-16 lg:pt-16">
          <div className="pb-2 lg:pb-16">
            <h2 className="text-[clamp(30px,4.6vw,50px)] font-bold leading-[1.08] text-white">
              Macaamiishaadu way soo qoraan. Dmc ayaa ka jawaabaya.
            </h2>
            <p className="mt-4.5 max-w-md text-[17px] text-white/70">
              Habeen iyo maalin, xitaa marka aad mashquul tahay. AI-du waxay fahantaa Af-Soomaaliga, qiimahana marna iskama sameyso: wuxuu ka qaataa
              catalog-gaaga oo keliya.
            </p>
            <ul className="mt-7 flex flex-wrap gap-2.5">
              {CHIPS.map(({ icon: Icon, label }) => (
                <li
                  key={label}
                  className="inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/8 px-3.5 py-2 text-sm font-medium"
                >
                  <Icon className="size-4 text-emerald-400" />
                  {label}
                </li>
              ))}
            </ul>
          </div>

          <div
            aria-label="Tusaale sheeko WhatsApp ah"
            className="w-full max-w-[330px] justify-self-center rounded-t-[46px] bg-[#1c2421] px-3 pt-3 shadow-[0_0_0_1px_rgb(255_255_255/0.08),0_30px_60px_-20px_rgb(0_0_0/0.6)]"
          >
            <div className="overflow-hidden rounded-t-[36px]">
              <div className="flex items-center gap-2.5 bg-[#075e54] px-3.5 pb-3 pt-8.5">
                <span className="grid size-[34px] place-items-center rounded-full bg-white text-[13px] font-bold text-[#075e54]">DA</span>
                <span className="leading-tight">
                  <b className="block text-sm">Dukaanka Anas</b>
                  <small className="text-[11px] opacity-80">online</small>
                </span>
              </div>
              <div className="wa-pattern flex min-h-[380px] flex-col gap-2 px-3 pb-5.5 pt-3.5">
                <Msg time="9:41">Salaan, bariis ma haysaan?</Msg>
                <Msg out time="9:41">
                  Haa. Bariis 25kg waa $25. Immisa rabtaa?
                </Msg>
                <Msg time="9:42">2 isii, Hodan ayaan joogaa</Msg>
                <Msg out time="9:42">
                  Dalabkaaga:
                  <span className="my-1.5 block rounded-lg bg-white/65 p-2 text-xs">
                    <span className="flex justify-between gap-3">
                      <span>2 × Bariis 25kg</span>
                      <span>$50</span>
                    </span>
                    <span className="flex justify-between gap-3">
                      <span>Keenis</span>
                      <span>$1</span>
                    </span>
                    <span className="mt-1 flex justify-between gap-3 border-t border-dashed border-black/15 pt-1 font-bold">
                      <span>Wadarta</span>
                      <span>$51</span>
                    </span>
                  </span>
                  Ma xaqiijinaysaa? 1. Haa · 2. Maya
                </Msg>
                <Msg time="9:43">1</Msg>
                <Msg out time="9:43">
                  Waa la helay. Dalabkaagu waa DA-0040. Lacagta EVC Plus ku dir.
                </Msg>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
