import { createFileRoute } from "@tanstack/react-router";

import Hero from "../components/Hero";
import PainPoints from "../components/PainPoints";
import SleepProfiles from "../components/SleepProfiles";
import NoTears from "../components/NoTears";
import WhatYouLearn from "../components/WhatYouLearn";
import WhatsAppSupport from "../components/WhatsAppSupport";
import Testimonials from "../components/Testimonials";
import About from "../components/About";
import Bonuses from "../components/Bonuses";
import Offer from "../components/Offer";
import Guarantee from "../components/Guarantee";
import Faq from "../components/Faq";
import Contact from "../components/Contact";
import Footer from "../components/Footer";

export const Route = createFileRoute("/")({
  component: Index,
});

function Index() {
  return (
    <main>
      <Hero />
      <PainPoints />
      <SleepProfiles />
      <NoTears />
      <WhatYouLearn />
      <WhatsAppSupport />
      <Testimonials />
      <About />
      <Bonuses />
      <Offer />
      <Guarantee />
      <Faq />
      <Contact />
      <Footer />
    </main>
  );
}
