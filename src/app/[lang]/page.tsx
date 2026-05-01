import { getDictionary } from '../../i18n/get-dictionary';
import { Locale } from '../../i18n/config';
import Hero from '../../components/Hero';
import Services from '../../components/Services';
import Works from '../../components/Works';
import Benefits from '../../components/Benefits';
import ContactForm from '../../components/ContactForm';

export default async function Home({
  params,
}: {
  params: Promise<{ lang: Locale }>;
}) {
  const { lang } = await params;
  const dict = await getDictionary(lang);

  return (
    <main>
      <Hero dict={dict} />
      <Services dict={dict} />
      <Works dict={dict} />
      <Benefits dict={dict} />
      <ContactForm dict={dict} />
    </main>
  );
}
