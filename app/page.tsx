import { Metadata } from 'next';
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import ProblemContext from '../components/ProblemContext';
import ProcessDefinition from '../components/ProcessDefinition';
import Prerequisite from '../components/Prerequisite';
import ProcessPhases from '../components/ProcessPhases';
import ServiceArchitecture from '../components/ServiceArchitecture';
import MonthlyCycle from '../components/MonthlyCycle';
import SebraeRole from '../components/SebraeRole';
import InvestmentAndSecurity from '../components/InvestmentAndSecurity';
import ClientResponsibilities from '../components/ClientResponsibilities';
import FAQ from '../components/FAQ';
import FinalCTA from '../components/FinalCTA';
import Footer from '../components/Footer';
import CookieBanner from '../components/CookieBanner';
import PrivacyModal from '../components/PrivacyModal';
import CookiePolicyModal from '../components/CookiePolicyModal';
import LanguageSwitcher from '../components/LanguageSwitcher';
import ScrollReveal from '../components/ScrollReveal';

export const metadata: Metadata = {
  title: 'Process Activation | TAG08 | Ativação com método',
  description: 'Ativação, ensino aplicado e governança da execução para transformar processos estruturados em capacidade operacional sustentável.',
  alternates: {
    canonical: 'https://tag08.com.br/process-activation',
    languages: {
      'pt-BR': 'https://tag08.com.br/process-activation',
      'en-US': 'https://tag08.com.br/en/process-activation',
      'es-ES': 'https://tag08.com.br/es/process-activation',
      'fr-FR': 'https://tag08.com.br/fr/process-activation',
    },
  },
  openGraph: {
    title: 'Process Activation | TAG08 | Ativação com método',
    description: 'Process Activation | TAG08 ativa, ensina e governa a execução dos processos com ciclos mensais, treinamento aplicado e acompanhamento real.',
    url: 'https://tag08.com.br/process-activation',
    siteName: 'TAG08 Studio',
    type: 'website',
    images: [
      {
        url: 'https://tag08.com.br/og-plano-base.png',
        width: 1200,
        height: 630,
        alt: 'Process Activation | TAG08 - Ativação com método',
      }
    ]
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Process Activation | TAG08',
    description: 'Ativação, ensino aplicado e governança de execução para transformar processos estruturados.',
    images: ['https://tag08.com.br/og-plano-base.png'],
  }
};

export default function Page() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    "serviceType": "Process Activation | TAG08",
    "name": "Process Activation | TAG08",
    "provider": {
      "@type": "Organization",
      "name": "TAG08",
      "url": "https://tag08.com.br"
    },
    "description": "Ativação, ensino aplicado e governança da execução para transformar processos estruturados em capacidade operacional sustentável.",
    "areaServed": "Worldwide",
    "hasOfferCatalog": {
      "@type": "OfferCatalog",
      "name": "Catálogo de Serviços Operacionais",
      "itemListElement": [
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Process Activation | TAG08"
          }
        }
      ]
    }
  };

  return (
    <div className="flex flex-col min-h-screen">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Navbar />
      <ScrollReveal />
      <main>
        <div className="reveal"><Hero /></div>
        <div className="reveal"><ProblemContext /></div>
        <div className="reveal"><ProcessDefinition /></div>
        <div className="reveal"><Prerequisite /></div>
        <div className="reveal"><ProcessPhases /></div>
        <div className="reveal"><ServiceArchitecture /></div>
        <div className="reveal"><MonthlyCycle /></div>
        <div className="reveal"><SebraeRole /></div>
        <div className="reveal"><ClientResponsibilities /></div>
        <div className="reveal"><InvestmentAndSecurity /></div>
        <div className="reveal"><FAQ /></div>
        <div className="reveal"><FinalCTA /></div>
      </main>
      <Footer />
      <CookieBanner />
      <PrivacyModal />
      <CookiePolicyModal />
      <LanguageSwitcher />
    </div>
  );
}
