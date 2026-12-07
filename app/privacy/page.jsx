// Privacy Policy (Ingiriis, Meta App Review) + koobid Soomaali ah. URL-yada: /privacy iyo /privacy.html (static export)
import Footer from '@/components/site/Footer';
import Header from '@/components/site/Header';
import { Container } from '@/components/site/layout';
import { COMPANY, LINKS } from '@/lib/site';

export const metadata = { title: 'Privacy Policy — Dmc | CARWO DMC' };

const H2 = (props) => <h2 className="mt-10 text-[22px] font-bold" {...props} />;
const P = (props) => <p className="mt-3 text-ink/80" {...props} />;
const UL = (props) => <ul className="mt-3 grid list-disc gap-2 pl-5.5 text-ink/80 marker:text-primary" {...props} />;
const A = (props) => <a className="font-semibold text-emerald-700 hover:underline" {...props} />;

export default function Privacy() {
  return (
    <>
      <Header />
      <main>
        <Container className="max-w-3xl pt-14">
          <h1 className="text-[clamp(32px,5vw,46px)] font-bold leading-[1.1]">Privacy Policy</h1>
          <p className="mt-2.5 text-muted-foreground">Last updated: 7 December 2026</p>

          <P>
            Dmc (&ldquo;we&rdquo;), a service of {COMPANY.legal}, provides a WhatsApp AI assistant and a web dashboard that help businesses answer
            their customers, take orders and bookings, and record sales, customer debts and payments. This policy explains what we collect and how we
            use it.
          </P>

          <H2>Information we collect</H2>
          <UL>
            <li>
              <strong>Business account details:</strong> the email address used to sign in to the dashboard, the business name and type, and the
              business WhatsApp number.
            </li>
            <li>
              <strong>Customer conversations:</strong> messages that customers send to a business&rsquo;s WhatsApp number and the replies sent by the
              assistant or the business, so the assistant can answer and the business can see the conversation.
            </li>
            <li>
              <strong>Business records:</strong> products and prices, orders, bookings, sales, customer debts and payments, including customer names,
              phone numbers and delivery addresses or locations that customers choose to share.
            </li>
            <li>
              <strong>Subscription details:</strong> trial and subscription dates and payments made to us.
            </li>
          </UL>
          <P>We do not collect contacts, photos or any other data from the phone beyond the messages described above.</P>

          <H2>How we use it</H2>
          <UL>
            <li>To answer customers, create orders and bookings, and show records back to the business.</li>
            <li>To manage free trials and subscriptions.</li>
            <li>To keep the service secure and improve its accuracy.</li>
          </UL>
          <P>
            To understand and reply to a message, its text is processed by an AI language model provider. We do not sell personal data or use it for
            advertising.
          </P>

          <H2>Who can see your data</H2>
          <P>
            Each business can only see its own records, and only the team members it invites. Data is stored with our database provider (Supabase),
            and messages are delivered through WhatsApp, which is operated by Meta. These providers process data only to deliver the service.
          </P>

          <H2>Your customers</H2>
          <P>
            Businesses are responsible for having their customers&rsquo; permission before recording their information or sending them messages
            through Dmc.
          </P>

          <H2>Keeping and deleting data</H2>
          <P>
            We keep records while an account is active. A business can ask us at any time to delete its account and all its records by contacting us
            on WhatsApp at <A href={LINKS.support}>{COMPANY.support}</A>; we delete them within 30 days. A customer of a business can ask that
            business, or us, to delete their information.
          </P>

          <H2>Security</H2>
          <P>Data is sent over encrypted connections, and database access is restricted so that each business can only reach its own records.</P>

          <H2>Changes</H2>
          <P>We may update this policy. The date above shows the latest version.</P>

          <H2>Contact</H2>
          <P>
            {COMPANY.legal} (Dmc), {COMPANY.addressEn}
            <br />
            Dmc WhatsApp number: <A href={LINKS.official}>{COMPANY.official}</A>
            <br />
            Support (WhatsApp / phone): <A href={LINKS.support}>{COMPANY.support}</A>
          </P>

          <hr className="mt-12" />
          <h2 lang="so" className="mt-10 text-[22px] font-bold">
            Soomaali (kooban)
          </h2>
          <P lang="so">
            Dmc wuxuu kaydiyaa xogta akoonka ganacsiga, fariimaha macaamiishu u soo diraan lambarka WhatsApp-ka ganacsiga, iyo diiwaannada (alaab,
            dalab, ballan, iib, deyn, bixin). Ganacsi kasta xogtiisa oo keliya ayuu arkaa. Xogtaada lama iibiyo. Haddii aad rabto in xogtaada la
            tirtiro, noogu soo qor WhatsApp-ka {COMPANY.support}.
          </P>
        </Container>
      </main>
      <Footer />
    </>
  );
}
