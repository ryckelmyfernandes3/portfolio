import { SpaceBackground } from "@/components/SpaceBackground";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { Historia } from "@/components/Historia";
import { Question } from "@/components/Question";
import { MindFlow } from "@/components/MindFlow";
import { Impact } from "@/components/Impact";
import { Projects } from "@/components/Projects";
import { Ecosystem } from "@/components/Ecosystem";
import { EngenhariaProducao } from "@/components/EngenhariaProducao";
import { Learnings } from "@/components/Learnings";
import { Beginning } from "@/components/Beginning";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";
import { profile, closing } from "@/lib/data";

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  description: closing,
  email: profile.email,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Ituiutaba",
    addressRegion: "MG",
    addressCountry: "BR",
  },
  sameAs: [profile.linkedin, profile.github],
  knowsAbout: [
    "Prevenção de Perdas",
    "Business Intelligence",
    "Análise de Dados",
    "Varejo Farmacêutico",
    "Inteligência Artificial",
    "Engenharia de Produção",
  ],
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
      />
      <SpaceBackground />
      <Navbar />
      <main>
        <Hero />
        <Historia />
        <Question />
        <MindFlow />
        <Impact />
        <Projects />
        <Ecosystem />
        <EngenhariaProducao />
        <Learnings />
        <Beginning />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
