import { Container, SectionHead } from '@/components/site/layout';

const STEPS = [
  { title: 'Is diiwaangeli', text: 'Samee akoon, geli magaca ganacsigaaga iyo noociisa. 30-ka maalmood ee ugu horreeya waa bilaash.' },
  { title: 'Ku xir WhatsApp-kaaga', text: 'WhatsApp → Linked devices → Link with phone number. Geli koodhka dashboard-ka kuu soo baxa.' },
  {
    title: 'Geli alaabta, AI-du ha shaqeyso',
    text: 'Ku dar alaabta iyo qiimaha, macluumaadka ganacsiga iyo lambarka EVC. Intaas kadib AI-du macaamiisha ayay ka jawaabaysaa.',
  },
];

export default function Steps() {
  return (
    <section id="sida" className="py-22">
      <Container>
        <SectionHead kicker="Sida uu u shaqeeyo" title="Saddex tallaabo, 10 daqiiqo">
          Ma jiro app cusub oo la soo dejiyo, lambarkaaga WhatsApp-na isma beddelayo.
        </SectionHead>
        <ol className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          {STEPS.map((s, n) => (
            <li key={s.title} className="rounded-[20px] border p-7.5">
              <span className="grid size-10 place-items-center rounded-full bg-ink font-bold text-white">{n + 1}</span>
              <h3 className="mt-5.5 text-lg font-bold">{s.title}</h3>
              <p className="mt-2 text-[15px] text-muted-foreground">{s.text}</p>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
